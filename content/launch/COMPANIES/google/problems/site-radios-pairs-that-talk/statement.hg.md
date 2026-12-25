Highway ki site par `n` mazdoor hand radio ke saath ek seedhi sadak par khade hain. Radio `i` position `x[i]` metre par hai aur uski pahunch `r[i]` metre hai. Ek hi position par kai radio ho sakte hain, aur list kisi khaas kram me nahi hai.

Do radio **baat** kar sakte hain agar unke beech ki doori `g = |x[i] − x[j]|` ye sab poora kare:

- `g ≤ r[i]` aur `g ≤ r[j]`: dono ek doosre tak pahunchte hain;
- `g ≥ d`: `d` metre se paas wale radio ek doosre ko jam karte hain.

**Baat kar sakne wale radio ke jode gino.** Har joda ek baar gino.

Function `countPairs(n, d, x, r)` likho (Python aur C me: `count_pairs`) jo ye ginti lautaye.
