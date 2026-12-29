`n` chaabiyan aur `m` taale hain, `m ≥ n`. Chaabiyon ke `n` alag size hain aur taalon ke `m` alag size. **Har chaabi theek ek taale me lagti hai**, same size wale me; baaki `m - n` taale nakli hain.

`ask(i, j)` chaabi `i` ko taale `j` me lagata hai: lage to `0`, chaabi taale se chhoti ho to `-1`, badi ho to `1`. Chaabi ko chaabi se ya taale ko taale se compare nahi kar sakte.

**Har chaabi ke liye us taale ka number lautao jisme wo lagti hai.** Chaabiyan `1` se `n`, taale `1` se `m`. `ask` zyada se zyada `3 * (n + m) * B` baar, jahan `B`, `n` ke binary me bits ki ginti hai; ek bhi zyada call par program `Too many questions` likh kar band ho jaata hai. Ye average me fast method ke liye kaafi hai, har chaabi ko har taale me lagane ke liye nahi.

Function `matchKeys(n, m)` likho (Python aur C me: `match_keys`).
