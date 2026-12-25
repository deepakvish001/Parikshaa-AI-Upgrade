Ek beaker kharab tap ke neeche rakha hai. Usme drops ki ginti ek poora number hai. Har minute inme se theek ek baat hoti hai, pehle jo bhi hua ho. Maano `W = w[0] + w[1] + ... + w[k]`.

- `w[0] / W` probability se ek drop sookh jaati hai, aur beaker me 1 drop kam ho jaati hai.
- `w[j] / W` probability se tap se `j` drops ek saath girti hain, aur beaker me `j` drops badh jaati hain (`j = 1, 2, ..., k`).

Experiment tab khatam hota hai jab beaker **khaali** ho jaaye, ya jab usme **`N` ya zyada drops** ho jaayen (tab wo chhalak jaata hai).

Tumhe drops ki `q` starting gintiyan milti hain. **Har ek ke liye experiment khatam hone tak minutes ki expected ginti batao, modulo `998244353`.** Expected value lowest terms me ek fraction `X/Y` hai; `X · Y^(-1) mod 998244353` print karo, jahan `Y^(-1)`, `Y` ka inverse hai modulo `998244353`. Saare tests me ye inverse hota hai.

Function `expectedMinutes(N, w, starts)` likho (Python aur C me: `expected_minutes`) jo jawab lautaye.
