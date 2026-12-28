Aam ki ek dukaan `k` tarah ke aam bechti hai. `n` buyers mein se har ek ke liye model har tarah ko ek score deta hai: score jitna zyada, buyer ke wo aam lene ki ummeed utni zyada. Dukaan ko **shares** chahiye: har buyer ke liye `k` positive numbers jinka sum 1 ho. Ek buyer ke scores $s_1, \dots, s_k$ hon to tarah $j$ ka share hai

$$p_j = \frac{e^{s_j}}{e^{s_1} + e^{s_2} + \dots + e^{s_k}}$$

Agar ek buyer ke saare scores mein wahi number $c$ joda jaaye, to shares wahi rehte hain. Ek khaas $c$ fraction ke neeche wale hisse ko theek 1 bana deta hai, isliye har share seedha $e^{s_j + c}$ ho jaata hai. Use buyer ka **shift** kaho.

**`row_shares(scores)` likho.** `scores` shape `(n, k)` ka float array hai: har buyer ki ek row. Shares return karo, shape `(n, k)` ka array, aur shifts, shape `(n,)` ka array. Scores bahut bade ya bahut chhote ho sakte hain, phir bhi har shift ek finite number hai. `scores` ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
