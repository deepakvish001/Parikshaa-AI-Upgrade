Ek kulfi ka thela sheher ki `S` jagahon ke beech ghoomta hai. Har jagah bechne wale ki ek **aadat** hai: `A` moves mein se ek, jo wo wahan hamesha karta hai. Jagah `s` mein move `a` se `R[s, a]` rupaye milte hain, aur thela `P[s, a, s2]` chance se jagah `s2` pahunchta hai. Ek step baad ka paisa `gamma` guna hi gina jaata hai.

Abhi ki aadaton ke saath jagah `s` ki keemat ye hai

$$V(s) = R(s, h_s) + \gamma \sum_{s_2} P(s, h_s, s_2)\, V(s_2)$$

yahan $h_s$ jagah $s$ ki aadat hai aur $\gamma$ `gamma` hai. Bechne wala apni aadatein **rounds** mein sudhaarta hai. Ek round ye hai:

1. Abhi ki aadaton ke saath har jagah ki exact keemat $V$ nikaalo.
2. Har jagah aur har move ke liye nikaalo ki wo move **ek baar** karke phir abhi ki aadaton par chalne ki keemat kya hai.
3. Har jagah aadat tabhi badlo jab koi move abhi wale se **0.0000001 se zyada** behtar ho. Nayi aadat sabse achha move hai; jo moves sabse achhe se 0.0000001 ke andar hon, unmein sabse chhote number wala. Saari jagahein ek saath badalti hain.

Jis pehle round mein koi aadat nahi badli, uske baad wo ruk jaata hai. Wo round bhi gina jaata hai.

**`improve_habits(P, R, gamma, start)` likho.** `P` ka shape `(S, A, S)` hai, `R` ka `(S, A)`, aur `start` mein `S` poore numbers hain, yaani pehli aadatein. Rounds ki ginti, aakhri aadatein aur unki keemat `V` return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
