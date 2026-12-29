`n` students ek tree banate hain: person 1 head hai, baaki har ek ka ek senior hai, aur student `i` ne `d_i` rupaye jama kiye. Student apne juniors se **ek ek karke, badhte number ke order me** report maangta hai, aur **sabki** aane ke baad hi report karta hai. Wo apna **total** batata hai: apna `d_i` plus juniors ke totals. Junior na ho to turant report. Head sabse aakhir me.

**Har report hone ke order me print karo: student number aur total.**

`reportOrder(n, kids, dues, par)` function likho (Python aur C me: `report_order`), jahan `kids[v]` me `v` ke juniors badhte order me hain. Chain `4 · 10^4` lambi ho sakti hai, isliye **recursion ki jagah apna stack use karo**. Totals `4 · 10^10` tak ja sakte hain: 64-bit integers use karo (C++ aur C me `long long`, Java me `long`).
