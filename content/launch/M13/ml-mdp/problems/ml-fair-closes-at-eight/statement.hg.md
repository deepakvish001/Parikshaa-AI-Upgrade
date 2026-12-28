Rehana ek mele mein chaat ka thela chalati hai, jo `T` turns ke baad band hota hai. Wahan `S` jagahein hain. Har turn mein wo `A` moves mein se ek karti hai. Jagah `s` par move `a` thele ko `P[s, a, s2]` chance se jagah `s2` le jaata hai. Turn `t` mein isse `crowd[t] * R[s, a]` rupaye milte hain, kyunki kuch turns mein bheed zyada hoti hai. Turns ki ginti 0 se shuru hoti hai.

Aakhri turn ke baad thela kisi jagah `s` par khada hota hai, aur isse ek baar `closing[s]` rupaye milte hain: negative, agar use door tak ghar kheenchna pade. Ek turn baad ka paisa `gamma` guna hi gina jaata hai, aur `gamma` 1 bhi ho sakta hai. $V_T(s) = \text{closing}(s)$ ke saath, turn $t$ ki shuruaat se sabse achha expected total ye hai

$$V_t(s) = \max_a \Big( \text{crowd}_t \cdot R(s, a) + \gamma \sum_{s_2} P(s, a, s_2)\, V_{t+1}(s_2) \Big)$$

**`plan_until_close(P, R, crowd, closing, gamma)` likho.** `P` ka shape `(S, A, S)` hai, `R` ka `(S, A)`, `crowd` ki length `T` aur `closing` ki length `S`. Do cheezein return karo: turn 0 ki shuruaat ke sabse achhe totals, length `S` ka array; aur poore numbers ka ek table, shape `(T, S)`, jiski row `t` mein turn `t` ke liye har jagah ka sabse achha move hai. Jo moves sabse achhe se 0.000001 ke andar hon, unmein sabse chhote number wala lo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
