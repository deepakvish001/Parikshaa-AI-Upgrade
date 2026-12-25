Sameer ko `n` customers ko wapas call karna hai, jo ek list par `1` se `n` tak likhe hain. Customer `i` ki complaint band hone me theek `a[i]` calls lagti hain.

Sameer **rounds** me kaam karta hai. Round 1 me wo list me neeche jaata hai, customer `1` se customer `n` tak, aur har customer ko ek baar call karta hai. Round 2 me wo upar jaata hai, `n` se `1` tak. Round 3 me phir neeche, aur aise hi, har round ke baad direction badalta hai. Jis customer ki complaint band ho chuki hai, use aage se chhod diya jaata hai. Sab complaints band hone par wo ruk jaata hai.

Uski calls ko unke order me `1, 2, 3, ...` number diya jaata hai. **Har customer ke liye us call ka number batao jo complaint band karti hai.**

Function `closingCall(a)` likho (Python aur C me: `closing_call`) jo customers `1` se `n` ke ye numbers lautaye.
