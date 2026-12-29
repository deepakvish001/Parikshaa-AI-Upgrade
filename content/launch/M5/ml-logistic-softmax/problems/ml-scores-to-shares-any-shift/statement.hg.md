Har buyer ke `k` scores ko shares mein badlo: `k` positive numbers jinka jod 1 ho. Wo shift bhi return karo jo ye karta hai. Scores $s_1, \dots, s_k$ wale buyer ke liye kind $j$ ka share hai

$$p_j = \frac{e^{s_j}}{e^{s_1} + e^{s_2} + \dots + e^{s_k}}$$

Buyer ke saare scores mein ek hi number $c$ jodne se shares nahi badalte. Ek khaas $c$ fraction ke neeche wale hisse ko theek 1 bana deta hai, taaki har share bas $e^{s_j + c}$ ho. Ise buyer ka **shift** kaho.

**`row_shares(scores)` likho.** `scores` `(n, k)` shape ka float array hai, har buyer ki ek row. **Shares return karo**, shape `(n, k)`, **aur shifts**, shape `(n,)`. Scores bahut bade ya bahut chhote ho sakte hain, aur har shift phir bhi finite number hai. `scores` mat badalna.
