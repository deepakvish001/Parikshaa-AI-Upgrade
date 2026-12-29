**`q` queries me se har ek ke liye numbers `l, l + 2^s, l + 2·2^s, ...` ka bitwise XOR batao, jab tak number `r` se upar na ho.**

Matlab: stalls ke number `0, 1, 2, ...` hain. Stall `l` ko diya milta hai, phir har theek `2^s` aage wale stall ko. **Lucky code** chune gaye stall numbers ka XOR hai.

Function `luckyCode(q, l, r, s)` likho (Python aur C me: `lucky_code`) jo queries ke kram me `q` codes lautaye.
