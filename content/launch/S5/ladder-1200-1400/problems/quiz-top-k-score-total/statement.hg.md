Scores ka ek board rakho aur `k` sabse bade scores ka sum batao. Tumhe `k` aur phir `q` commands milte hain:

- `1 x`: score `x` board par likha jaata hai.
- `2 x`: `x` ke barabar ek score mita diya jaata hai. Wo hamesha board par hota hai.
- `3`: **board ke `k` sabse bade scores ka sum print karo.** `k` se kam scores hon to sabka sum print karo; khaali board ka `0`.

Barabar scores alag entries hain: `7` ke do scores do baar gine jaate hain.

`TopBoard` class likho jisme `add(x)`, `remove(x)` aur `bestSum()` methods hon (Python me: `best_sum`; C me: `board_add`, `board_remove`, `board_best_sum` functions). `8 · 10^4` commands ho sakte hain, isliye har sawaal par board sort karna bahut slow hai. Sum `2^31` paar kar sakta hai: 64-bit integers use karo.
