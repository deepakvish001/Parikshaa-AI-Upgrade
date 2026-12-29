Har customer ke liye us call ka number nikaalo jo uski complaint band karti hai.

- `n` customers `1` se `n` tak list me hain. Customer `i` ki complaint band hone me theek `a[i]` calls lagti hain.
- Calls **rounds** me hoti hain. Round 1 list me neeche jaata hai, `1` se `n` tak, har customer ko ek call. Round 2 upar jaata hai, `n` se `1` tak. Round 3 phir neeche, aur aise hi, har round ke baad direction badalta hai.
- Jiski complaint band ho gayi, use aage se chhod diya jaata hai. Sab complaints band hone par calling ruk jaati hai.

Calls ko unke order me `1, 2, 3, ...` number milta hai.

Function `closingCall(a)` likho (Python aur C me: `closing_call`) jo customers `1` se `n` ke band karne wali call ke numbers lautaye.
