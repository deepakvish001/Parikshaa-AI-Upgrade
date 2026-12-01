**Udaharan 5: kya n ko a × a + b × b likh sakte hain?** Humein a <= b wala pehla pair chahiye. Jaise hi ek pair mile, dono loops rukne chahiye. Par `break` **sirf usi loop se nikalta hai jisme likha hai**. Isliye hum flag use karte hain, pichhle chapter ki tarah:

1. Loops se pehle, `found = false`.
2. Andar wale loop me, pair milne par: `found = true`, jawab x aur y me save karo, aur `break`. Ye sirf `b` loop se nikalta hai.
3. Andar wale loop ke theek baad, abhi bhi bahar wale loop ke andar: `if (found) break;`. Ye `a` loop se nikalta hai.

Loop conditions kaam bhi bachati hain. Bahar wala loop tab rukta hai jab a × a, n se zyada ho, aur andar wala loop tab rukta hai jab a × a + b × b, n se zyada ho, kyunki bada `b` sum ko sirf bada karta hai. n = 13 ke liye:

| a | b | a × a + b × b | kya hota hai |
|---|---|---|---|
| 1 | 1 | 2 | aage chalo |
| 1 | 2 | 5 | aage chalo |
| 1 | 3 | 10 | aage chalo |
| 1 | 4 | 17 | 13 se zyada: andar wala loop khatam |
| 2 | 2 | 8 | aage chalo |
| 2 | 3 | 13 | mil gaya: andar ka `break`, phir bahar ka `break` |

Ye `2 3` chhaapta hai. n = 25 ke liye ye `3 4` chhaapta hai, aur n = 3 ke liye `none`.

Line `if (found) break;` hata do aur n = 50 try karo. Andar ka `break` a = 1, b = 7 par chalta hai, par bahar wala loop chalta rehta hai, aur a = 5 par b = 5 dhoondh leta hai. Ab x aur y me aakhri pair hai, pehla nahi. Flag hi "is loop se niklo" ko "dono loops se niklo" banata hai.
