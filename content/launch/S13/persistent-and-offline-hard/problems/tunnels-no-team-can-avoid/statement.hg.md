Ek cave system me `n` caves hain, number `1` se `n`, aur `m` tunnels hain, number `1` se `m`. Tunnel `i` caves `a` aur `b` ko jodti hai aur dono taraf chal sakte hain. Do tunnels wahi do caves jod sakti hain.

Phir ek ke baad ek `q` events hote hain:

- `1 a b`: `a` aur `b` ke beech ek nayi tunnel khodi jaati hai. Usko agla khaali number milta hai: `m + 1`, phir `m + 2`, aur aise hi aage.
- `2 i`: tunnel `i` band ho jaati hai. Is waqt wo khuli hai, aur wo phir kabhi nahi khulti.
- `3 a b`: cave `a` ki rescue team cave `b` tak jaana chahti hai. Kitni khuli tunnels `a` se `b` ke **har** route par aati hain?

Agar khuli tunnels ka koi route `a` se `b` tak nahi jaata, to jawab `-1` hai. Agar `a = b` hai, to team wahi rehti hai aur jawab `0` hai.

**Kind 3 ke har event ka jawab do.** Saare events shuru se pata hain.

Function `weakTunnels(n, tunnels, events)` likho (Python aur C me: `weak_tunnels`) jo jawab order me lautaye.
