Harbans Ludhiana ki ek carpentry shop me kaam karta hai. Wo lambe lakdi ke scales par marks paint karta hai, aur har mark ki ek height hoti hai. Wo heights ka pattern ek niyam se banata hai:

- `R(1)` bas `[1]` hai.
- `R(k)` hai `R(k - 1)`, phir height `k` ka ek mark, phir dobara `R(k - 1)`.

To `R(2) = [1, 2, 1]`, `R(3) = [1, 2, 1, 3, 1, 2, 1]` aur `R(4) = [1, 2, 1, 3, 1, 2, 1, 4, 1, 2, 1, 3, 1, 2, 1]`. Pattern `R(k)` me `2^k - 1` marks hain, aur sabse ooncha mark, `k`, theek beech me hai, position `2^(k - 1)` par.

Grahak bahut lambe scales ke baare me poochhte hain. Tumhe `t` sawaal milte hain. Har sawaal me `k` aur ek position `p` hai, 1 se gini hui. **`R(k)` ki position `p` wale mark ki height print karo.**

Ek recursive function `markAt(k, p)` likho (Python aur C me: `mark_at`). Scale `R(60)` me `10^18` se zyada marks hain, to tum use bana nahi sakte. Uski jagah niyam use karo: `R(k)` ka beech `k` hai, aur baaki har position `R(k - 1)` ki do copies me se kisi ek me padti hai.

`p` `2^60` ke kareeb ho sakta hai: 64-bit number lo (C++ aur C me `long long`, Java me `long`), aur `2^(k - 1)` bhi 64 bits me banao (`1LL << (k - 1)`, `1L << (k - 1)`).
