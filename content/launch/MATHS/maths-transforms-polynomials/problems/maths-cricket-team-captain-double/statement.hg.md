Team me `n` players hain. Player `i` ke liye `d[i]` aur numbers `w[0], w[1], …, w[d[i]]` pata hain: wo player theek `r` runs `w[r]` alag tareekon se banata hai.

**Theek ek** player captain hota hai, aur captain ke runs **do baar gine** jaate hain. Result matlab captain ka chunaav aur har player ke liye scoring ka ek tareeka; uska **total** gine hue runs ka jod hai.

**`0` se `S + M` tak har total ke liye us total wale results gino, modulo** `998244353`. `S` saare `d[i]` ka jod hai aur `M` sabse bada `d[i]`.

Function `captainTotals(players)` likho (Python me: `captain_totals`) jise har player ki list `w` milti hai aur jo `S+M+1` counts lautata hai. C me `captain_totals(n, d, w, out)`, jahan `w[i]` player `i` ki list hai aur `out` me `S+M+1` jagah hain.
