Ek mine me `n` caves aur `m` tunnels hain. Tunnel `i` caves `a[i]` aur `b[i]` ko jodti hai aur dono directions me chalti hai. Do tunnels wahi do caves jod sakti hain.

Har raat ek repair team tunnels ki ek **run** band karti hai: wo do numbers `l` aur `r` chunti hai, jahan `1 ≤ l ≤ r ≤ m`, aur tunnels `l, l+1, ..., r` band karti hai. Baaki saari tunnels khuli rehti hain. Subah band tunnels phir khul jaati hain.

Jab tak run band hai, caves **groups** me bant jaate hain: do caves ek group me hain agar khuli tunnels se ek se doosre tak raasta hai. Jis cave par koi khuli tunnel nahi, wo akela ek group hai. Raat ka guard zyada se zyada `k` groups dekh sakta hai, isliye run **safe** hai agar uske band rehte zyada se zyada `k` groups hon.

**Safe runs `(l, r)` gino.** Agar saari tunnels khuli hone par bhi `k` se zyada groups hain, to jawab `0` hai.

Function `countRuns(n, k, tunnels)` likho (Python aur C me: `count_runs`) jo ye ginti lautaye.
