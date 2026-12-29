Heights ka pattern ek rule se banta hai:

- `R(1)` `[1]` hai;
- `R(k)` pehle `R(k - 1)`, phir height `k` ka ek mark, phir `R(k - 1)` dobara.

Yaani `R(2) = [1, 2, 1]`, `R(3) = [1, 2, 1, 3, 1, 2, 1]` aur `R(4) = [1, 2, 1, 3, 1, 2, 1, 4, 1, 2, 1, 3, 1, 2, 1]`. `R(k)` me `2^k - 1` marks hain, aur `k` beech me position `2^(k - 1)` par hai.

**`t` sawaal `k p` me se har ek ke liye `R(k)` ki position `p` (1 se) ki height print karo.**

Recursive function `markAt(k, p)` likho (Python aur C me: `mark_at`). `R(60)` me `10^18` se zyada marks hain, isliye bana nahi sakte: `R(k)` ka beech `k` hai, aur baaki har position `R(k - 1)` ki do copies me se ek me hai.

`p` `2^60` ke paas ho sakta hai: 64-bit number use karo (C++ aur C me `long long`, Java me `long`), aur `2^(k - 1)` bhi 64 bits me banao (`1LL << (k - 1)`, `1L << (k - 1)`).
