**Safe runs `(l, r)` gino.** Mine me `n` caves aur `m` two-way tunnels hain. Tunnel `i` `a[i]` aur `b[i]` ko jodti hai; do tunnels same caves jod sakti hain.

Run tunnels `l, l+1, ..., r` band karti hai, `1 ≤ l ≤ r ≤ m`; baaki khuli. Tab khuli tunnels se jude caves ek **group** hain. Bina khuli tunnel wala cave apna alag group. Run **safe** hai agar band rehte zyada se zyada `k` groups hon.

Saari tunnels khuli hone par bhi `k` se zyada groups hon to jawab `0`.

`countRuns(n, k, tunnels)` likho (Python aur C me: `count_runs`) jo ye ginti lautaye.
