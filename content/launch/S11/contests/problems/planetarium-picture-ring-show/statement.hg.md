Ek planetarium apne dome par `n` tasveerein dikhata hai, places `1` se `n` par jo ek gola banate hain. Shuru me tasveer `i` place `i` par hai. Show ke dauraan operator `q` commands deta hai:

- `1 k 0`: har tasveer `k` places aage badhti hai. Place `p` wali tasveer place `p + 1` par jaati hai, aur place `n` se place `1` par; aisa `k` baar hota hai.
- `2 0 0`: gola mirror hota hai. Place `p` wali tasveer place `n + 1 - p` par jaati hai, sab `p` ke liye ek saath.
- `3 a b`: places `a` aur `b` ki tasveerein aapas me jagah badalti hain.
- `4 p 0`: sawaal: abhi place `p` par kaunsi tasveer hai?
- `5 x 0`: sawaal: abhi tasveer `x` kis place par hai?

**Har sawaal ka jawab do, usi kram me.**

Function `runShow(n, ops)` likho (Python aur C me: `run_show`) jo jawab lautaye.
