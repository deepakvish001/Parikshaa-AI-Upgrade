`n` log ek tree banate hain: person 1 head hai, aur 2 se `n` tak har ek ka ek senior hai. Jise call aati hai wo apne juniors ko **badhte number ke order me** call karta hai, aur agle ko tabhi jab pichhla apni **saari** calls, poori chain tak, khatam kar le.

**Saare `n` logon ko call milne ke order me print karo, person 1 se shuru.**

`callOrder(n, kids)` function likho (Python aur C me: `call_order`), jahan `kids[v]` `v` ke juniors ki badhte order me list hai. Chain `10^5` lambi ho sakti hai, isliye recursion ka call stack khatam ho sakta hai: **apna stack use karo.** Senior ka number junior se bada bhi ho sakta hai.
