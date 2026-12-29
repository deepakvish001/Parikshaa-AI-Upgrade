MDP ki same state values par value-update jobs ki list ek ke baad ek chalao.

**`run_plan(P, R, gamma, V, plan)` likho.** State `s` mein move `a` `R[s, a]` points deta hai aur chance `P[s, a, s2]` se `s2` par le jaata hai. `P` `(S, A, S)`, `R` `(S, A)`, `V` pehli values, `plan` pairs `(word, k)` ki list. Abhi ki values ke saath move ki keemat hai

$$Q(s, a) = R(s, a) + \gamma \sum_{s_2} P(s, a, s_2)\, V(s_2)$$

jahan $\gamma$ = `gamma`.

- `hold k`: har state mein abhi ki values ke hisaab se best $Q$ wala move chuno. Phir `k` baar saari values ko **ek saath** in chune moves ke $Q$ se badlo. Chunaav poori job mein fixed rehta hai.
- `walk k`: states `0, 1, ..., S - 1` par `k` baar chalo. Har ek par best $Q$ ko `V[s]` mein **turant** daalo, taaki agli states use istemaal karein.
- `urgent k`: `k` baar, wo state dhundho jiska best $Q$, `V[s]` se sabse door hai (upar ya neeche), isi pal ki values ke hisaab se, aur uska best $Q$ `V[s]` mein daalo. Aur kuch nahi badalta.

Ties: `hold` mein best se 0.0000001 ke andar wale moves mein sabse chhota number lo. `urgent` mein jin states ki doori sabse badi se 0.0000001 ke andar ho, unme sabse chhota number lo.

**Har job ka ek array wali list return karo**: us job ke turant baad ki values. Inputs ko mat badalna. `urgent` job bahut lambi ho sakti hai, isliye uska har step sasta rakho.
