Ek zabt kiye gaye vault me detective ko `n` chaabiyan aur `m` taale milte hain, `m ≥ n`. Chaabiyon ke `n` alag size hain, taalon ke `m` alag size. **Har chaabi theek ek taale me lagti hai** (same size wale me). Baaki `m - n` taale nakli hain jinme koi chaabi nahi lagti. Size dekh kar koi nahi bata sakta.

Ek hi test hai: chaabi ko taale me lagakar dekhna. `ask(i, j)` `0` deta hai agar chaabi `i` taale `j` me lagti hai, `-1` agar chaabi taale se chhoti hai, aur `1` agar chaabi badi hai. Chaabi ko chaabi se ya taale ko taale se compare nahi kar sakte.

**Har chaabi ke liye us taale ka number lautao jisme wo lagti hai.** Chaabiyan `1` se `n`, taale `1` se `m`. Tum `ask` ko zyada se zyada `3 * (n + m) * B` baar bula sakte ho, jahan `B`, `n` ke binary me bits ki ginti hai; ek bhi zyada call par program `Too many questions` likh kar band ho jaata hai. Ye limit average me fast method ke liye kaafi hai, har chaabi ko har taale me lagane ke liye nahi.

Function `matchKeys(n, m)` likho (Python aur C me: `match_keys`).
