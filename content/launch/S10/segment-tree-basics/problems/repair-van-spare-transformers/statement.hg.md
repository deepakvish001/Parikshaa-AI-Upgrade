Har van trip me `l` se `r` ke `k` tak overloaded transformers badlo, aur unka hisaab do.

Sadak par `n` transformers hain, transformer `i` ka load `a[i]` hai.

`q` events hain, kram se:

- `1 i y`: transformer `i` ka load `y` ho jaata hai.
- `2 l r x k`: `k` spares wali van transformer `l` se `r` tak chalti hai. Har us transformer par jiska load **strictly `x` se zyada** ho, jab tak spare bache, wo use badalti hai, aur wahan load `0` ho jaata hai.

Badlaav aage ke events me bane rehte hain. **Har trip ke liye badle gaye transformers ki ginti aur badalne se pehle unka total load print karo.**

Function `vanVisits(load, events)` likho (Python aur C me: `van_visits`) jo har trip ka ek pair (count, total) lautaye.
