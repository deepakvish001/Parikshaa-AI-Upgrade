Ek khilaune wali ghadi me `0` se `m-1` tak `m` nishaan hain, aur ek sui jo nishaan `s` se shuru hoti hai. Usme `b` button hain. Har button do me se ek kism ka hai, ek number `d` ke saath:

- kism `0`, **ghumao**: nishaan `x` wali sui `(x + d) mod m` par jaati hai.
- kism `1`, **palto**: nishaan `x` wali sui koodkar `(d - x) mod m` par jaati hai.

Ek bachcha theek `n` baar button dabata hai. Har baar `b` me se koi bhi button chun sakta hai. Do sequence alag hain agar kisi press par fark ho (list ke do button alag maane jaate hain, chahe kaam ek hi karein).

**Har nishaan `t` (`0` se `m-1`) ke liye wo sequences gino jinke baad sui `t` par ho, modulo `1000000007`.**

Function `handCounts(m, s, n, buttons)` likho (Python aur C me: `hand_counts`) jo `m` ginti lautaye.
