Har request ke liye dono logon ke upar wala sabse neeche ka agent dhundo jo use sign kar sake.

- `n` agents ek tree banate hain. Agent `1` head hai. Baaki har agent `i` ek boss `p[i]` ko report karta hai, `p[i] < i`.
- Agent ki **chain** hai wo khud, uska boss, us boss ka boss, aur aise hi agent `1` tak.
- Agent `i` zyada se zyada `limit[i]` rupaye ki purchase sign kar sakta hai. Limits kisi order me nahi hain.

`q` requests me har ek me `a`, `b` aur `x` hain. **Wo sabse neeche wala agent batao jo dono chains par ho aur jiska `limit ≥ x` ho.** Sabse neeche matlab head se sabse door. `a` ki chain me `a` bhi hai, to jawab `a` ya `b` ho sakta hai. Koi na ho to jawab `-1` hai.

Function `lowestSigners(n, boss, limit, requests)` likho (Python aur C me: `lowest_signers`) jo har request ka ek jawab lautaye.
