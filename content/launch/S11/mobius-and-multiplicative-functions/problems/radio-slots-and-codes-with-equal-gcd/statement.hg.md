Ek radio station ke din me programme slots `1, 2, ..., n` hain. Slot `i` me code `a_i` wala gaana bajta hai.

Slots `i < j` ka pair **echo pair** hai agar slot numbers utna hi share karte hain jitna codes: `gcd(i, j) = gcd(a_i, a_j)`.

**Echo pairs gino.** Koi na ho to jawab `0` hai.

Function `countEchoPairs(codes)` likho (Python aur C me: `count_echo_pairs`), jahan `codes[0]` slot 1 ka code hai.
