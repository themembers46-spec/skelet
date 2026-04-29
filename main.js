const input = document.getElementById("taskinput")
const btn = document.getElementById("addbtn")
const list = document.getElementById("list")

let задачи =["упал", "вставай", "стал", "упай"]
function render (){
    list.innerHTML=""
    for(let i =0;i<задачи.length;i++){
        const task=задачи[i]
        const li =document.createElement("li")
        li.textContent=task
        list.appendChild(li)
    }
}
btn.addEventListener("click",()=>{
    задачи.push(input.value)
    render()
})