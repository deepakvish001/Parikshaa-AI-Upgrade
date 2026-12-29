`n` tasveerein places `1` se `n` par hain, jo ek gola banate hain. Shuru me tasveer `i` place `i` par hai. `q` commands aate hain:

- `1 k 0`: har tasveer `k` places aage badhti hai. Place `p` wali tasveer `p + 1` par jaati hai, aur place `n` se place `1` par; aisa `k` baar hota hai.
- `2 0 0`: gola mirror hota hai: place `p` wali tasveer place `n + 1 - p` par jaati hai, sab `p` ke liye ek saath.
- `3 a b`: places `a` aur `b` ki tasveerein aapas me jagah badalti hain.
- `4 p 0`: abhi place `p` par kaunsi tasveer hai?
- `5 x 0`: abhi tasveer `x` kis place par hai?

**Har sawaal ka jawab do, usi kram me.**

Function `runShow(n, ops)` likho (Python aur C me: `run_show`) jo jawab lautaye.
