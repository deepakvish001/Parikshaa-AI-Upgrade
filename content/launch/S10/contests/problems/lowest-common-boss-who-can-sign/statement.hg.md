Ek IT helpdesk me `n` agents hain. Agent `1` head hai. Baaki har agent `i` ek boss `p[i]` ko report karta hai, aur `p[i] < i`. Kisi agent ki **chain** hai: wo agent, phir uska boss, phir boss ka boss, aur aise agent `1` tak.

Agent `i` zyada se zyada `limit[i]` rupaye ki kharidari sign kar sakta hai. Limits kisi order me nahi hain: boss ki limit apne neeche wale se chhoti bhi ho sakti hai.

Har `q` requests me teen numbers hain `a`, `b` aur `x`: agents `a` aur `b` ko milkar `x` rupaye ki kharidari chahiye. **Wo sabse neeche wala agent batao jo dono chains par ho aur sign kar sake** (`limit ≥ x`). Sabse neeche matlab head se sabse door. `a` ki chain me `a` khud bhi hai, to jawab `a` ya `b` bhi ho sakta hai. Agar aisa koi agent nahi hai, to jawab `-1` hai.

Function `lowestSigners(n, boss, limit, requests)` likho (Python aur C me: `lowest_signers`) jo har request ka jawab lautaye.
