console.log("hello");
const textbox = document.querySelector("#textbox");
const btn_1 = document.querySelector("#btn_1");
const showingArea = document.querySelector("#showingArea");

btn_1.addEventListener("click", () => {
    if (textbox.value.length === 0) {
        alert ("入力欄が空です。");
    } else {
        showingArea.textContent = `${textbox.value}`;
    }
});

const btn_2 = document.querySelector("#btn_2");

const colors = [
    "lightblue",
    "lightgreen",
    "lightcoral",
    "white",
];
let colorIndex = 0;

btn_2.addEventListener("click", () => { 
    document.body.style.background = colors[colorIndex];
    colorIndex = (colorIndex + 1) % colors.length;
});

const btn_3 = document.querySelector("#btn_3");
const spans = document.querySelectorAll(".span");

btn_3.addEventListener("click", () => { 
    spans.forEach(span => {
        span.classList.toggle("highlight");
    })
});

const myTable = document.querySelector(".myTable");
const textarea_4 = document.querySelector(".textarea_4");
const btn_4 = document.querySelector(".btn_4");
const trs = document.querySelectorAll(".myTable tr");

btn_4.addEventListener("click", () => {
    const text = textarea_4.value.trim();
    
    if (text === "") {
        alert("テキストエリアが空です。");
        return;
    }
    
    // 空いている行を探す
    let targetRow = null;
    for (let i = 0; i < trs.length; i++) {
        const td = trs[i].querySelector("td");
        if (td.textContent.trim() === "") {
            targetRow = trs[i];
            break;
        }
    }
    
    // 空いている行が見つかった場合
    if (targetRow) {
        const td = targetRow.querySelector("td");
        td.textContent = text;
        textarea_4.value = "";
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "消去";
        deleteBtn.className = "delete-btn";
        deleteBtn.addEventListener("click", () =>{
            td.textContent = "";
            deleteBtn.remove();
            
            // 表示回数を1減らす
            const span_4_2 = document.querySelector(".span_4_2");
            const currentCount = parseInt(span_4_2.textContent) || 0;
            span_4_2.textContent = Math.max(0, currentCount - 1);
            
            // 表示回数が3未満になったらボタンを再有効化
            if (parseInt(span_4_2.textContent) < 3) {
                btn_4.disabled = false;
            }
        });
        td.appendChild(deleteBtn);
    } else {
        alert("すべての行が埋まっています。");
    }
    
    // 表示回数を増やす？？？？？
    const span_4_2 = document.querySelector(".span_4_2");
    const currentCount = parseInt(span_4_2.textContent) || 0;
    span_4_2.textContent = currentCount + 1;
    
    // 表示回数が3以上になったらボタンを無効化
    if (currentCount + 1 >= 3) {
        btn_4.disabled = true;
    }
});

const myTable_6 = document.querySelector(".myTable_6");
const textarea_6 = document.querySelector(".textarea_6");
const btn_6 = document.querySelector(".btn_6");

btn_6.addEventListener("click", () =>{
    const span_6_2 = document.querySelector(".span_6_2");
    const currentCount = parseInt(span_6_2.textContent) || 0;
    if(currentCount + 1 <= 3){
        let newRow= myTable_6.insertRow();
        let newCell = newRow.insertCell();
        newCell.textContent = textarea_6.value;

        if (textarea_6.value === "") {
            alert("テキストエリアが空です。");
            return;
        }
        console.log(currentCount);
        span_6_2.textContent = currentCount + 1;
    }else{
        myTable_6.deleteRow(0);
        let newRow= myTable_6.insertRow();
        let newCell = newRow.insertCell();
        newCell.textContent = textarea_6.value;
    }
    
})

for(let i=1; i<6; i++){
    console.log(i);
}

