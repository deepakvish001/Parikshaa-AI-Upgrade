Har mark ke liye `n` button press ke wo sequences gino jo sui ko wahan chhodte hain.

Ghadi me `m` marks hain, `0` se `m-1`, aur ek sui jo mark `s` se shuru hoti hai. `b` buttons hain, har ek do me se ek kism ka, number `d` ke saath:

- kind `0`, **turn**: mark `x` wali sui `(x + d) mod m` par jaati hai.
- kind `1`, **mirror**: mark `x` wali sui `(d - x) mod m` par kood jaati hai.

Buttons theek `n` baar dabte hain, har baar `b` me se koi bhi. Do sequences alag hain agar kisi press par alag hon (list ke do buttons alag maane jaate hain chahe kaam same ho).

**`0` se `m-1` tak har mark `t` ke liye `t` par khatam hone wale sequences ki ginti modulo `1000000007` lautao.**

Function `handCounts(m, s, n, buttons)` likho (Python aur C me: `hand_counts`) jo `m` gintiyan lautaye.
