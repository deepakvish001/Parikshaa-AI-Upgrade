Ek Ludo robot board ki apni `S` situations mein se har ek ke liye ek score `V[s]` rakhta hai. Situation `s` mein wo `A` moves mein se ek khel sakta hai: move `a` `R[s, a]` points deta hai aur `P[s, a, s2]` chance se situation `s2` mein le jaata hai. Uske scores abhi kachche hain. Abhi ke scores ke saath ek move ki keemat ye hai

$$Q(s, a) = R(s, a) + \gamma \sum_{s_2} P(s, a, s_2)\, V(s_2)$$

yahan $\gamma$ `gamma` hai. Do games ke beech chhota sa break hota hai, jisme kaam kabhi poora nahi hota. Isliye robot ek **plan** par chalta hai: jobs ki ek list, jo ek ke baad ek unhi scores par hoti hain. Job ek shabd aur ek poora number `k` hai.

- `hold k`: Har situation mein abhi ke scores ke hisaab se sabse achhe $Q$ wala move chuno. Phir `k` baar saare scores **ek saath** in chune hue moves ke $Q$ se badlo. Poori job mein chunaav wahi rehta hai; sirf $Q$ ke andar ke scores badalte hain.
- `walk k`: Situations `0, 1, ..., S - 1` se `k` baar guzro. Har ek par sabse achha $Q$ **turant** `V[s]` mein daalo, taaki agli situations use hi istemaal karein.
- `urgent k`: `k` baar wo situation dhoondho jahan is pal ke scores ke hisaab se sabse achha $Q$ `V[s]` se sabse door ho, upar ya neeche. Uska sabse achha $Q$ `V[s]` mein daalo. Aur kuch nahi badalta.

Ties: `hold` mein sabse achhe se 0.0000001 ke andar wale moves mein sabse chhote number wala lo. `urgent` mein jin situations ki doori sabse badi se 0.0000001 ke andar ho, unmein sabse chhote number wali lo.

**`run_plan(P, R, gamma, V, plan)` likho.** `P` ka shape `(S, A, S)` hai, `R` ka `(S, A)`, `V` mein pehle scores hain, aur `plan` jodiyon `(word, k)` ki list hai. Ek list return karo jisme har job ke liye ek array ho: us job ke theek baad ke scores. Inputs ko mat badalna. `urgent` job bahut lambi ho sakti hai, isliye uska ek ek step sasta rakhna faayde ka hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
