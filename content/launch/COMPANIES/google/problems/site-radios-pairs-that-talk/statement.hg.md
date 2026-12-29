Ek seedhi sadak par `n` radio hain. Radio `i` position `x[i]` metre par hai aur uski pahunch `r[i]` metre hai. **Baat kar sakne wale radio ke jode gino.** Har joda ek baar gino.

Do radio **baat** kar sakte hain agar `g = |x[i] − x[j]|` ye sab poora kare:

- `g ≤ r[i]` aur `g ≤ r[j]`: dono ek doosre tak pahunchte hain;
- `g ≥ d`: `d` metre se paas wale radio ek doosre ko jam karte hain.

Ek hi position par kai radio ho sakte hain, aur list kisi khaas kram me nahi hai.

Function `countPairs(n, d, x, r)` likho (Python aur C me: `count_pairs`) jo ye ginti lautaye.
