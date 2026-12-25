Mess har roti ke `4` rupaye leti hai aur dal ke `10` rupaye ek baar.

**Macro `BILL(r)` likho**, `r` rotis wale khane ka daam: `r` guna `4`, plus `10`.

Uske aas paas ka program likha hua hai. Wo `a`, `b` aur `k` padhta hai aur `BILL` ko badi expressions ke andar rakhta hai: `BILL(a)`, `BILL(a + b)`, `1000 - BILL(a)`, `BILL(b) * k` aur `BILL(a > b ? a : b)`. Har ek ki value wahi aani chahiye jo pehle `r`, phir bill, phir baaki hisaab karne se aati hai.

Program `BILL(0)` se ek global variable bhi shuru karta hai, isliye `BILL` ko macro hi hona hai: wahan function call allowed nahi hai.
