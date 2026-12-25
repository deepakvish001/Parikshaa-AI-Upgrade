Indore ke ek college me fantasy cricket game ki team me `n` players hain. Player `i` ke liye `d[i]` aur numbers `w[0], w[1], …, w[d[i]]` pata hain: wo theek `r` runs `w[r]` alag tareekon se banata hai.

Match se pehle **theek ek** player captain banaya jaata hai. Captain ke runs **do baar gine** jaate hain; baaki har player ke runs ek baar. Ek result matlab captain ka chunaav aur har player ke liye scoring ka ek tareeka. **Total** gine hue runs ka jod hai.

**`0` se `S + M` tak har total ke liye us total wale results gino, modulo** `998244353`. Yahan `S` saare `d[i]` ka jod hai aur `M` sabse bada `d[i]`.

Function `captainTotals(players)` likho (Python me: `captain_totals`) jise har player ki list `w` milti hai aur jo `S+M+1` counts lautata hai. C me `captain_totals(n, d, w, out)`, jahan `w[i]` player `i` ki list hai aur `out` me `S+M+1` jagah hain.
