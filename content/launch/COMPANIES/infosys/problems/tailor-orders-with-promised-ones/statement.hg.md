Ek darzi ke paas `n` order hain. Order `i` me `d_i` minute ki silaai lagti hai aur wo minute `D_i` tak (abhi minute `0` se gin kar) poora hona chahiye. Darzi ek time par ek hi order silta hai aur jo shuru karta hai use poora karta hai.

Kuch order **pakke** hain (`m_i = 1`): un sabko lena aur time par poora karna **zaroori** hai. Baaki order le sakte ho ya mana kar sakte ho.

**Zyada se zyada order lo (pakke order mila kar). Utne order wale sab tareekon me total silaai time sabse kam rakho.** Agar sirf pakke order bhi sab time par na ho sakein, to jawab `-1` hai.

Function `planOrders(n, d, D, m)` likho (Python aur C me: `plan_orders`) jo ginti aur total time lautaye.
