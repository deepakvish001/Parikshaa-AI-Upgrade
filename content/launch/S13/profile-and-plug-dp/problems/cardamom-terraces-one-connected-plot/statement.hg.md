**Free cells ke alag connected plots gino, modulo `10^9 + 7`.** Zameen me `n` rows aur sirf `m` columns hain; har cell **free** (`.`) ya **rock** (`#`).

Rocks `p` rows ka pattern dohraate hain: zameen ki row `i` (`0` se) pattern ki row `i mod p` jaisi. Theek `n` rows hain, to aakhri copy kat sakti hai.

**Plot** ek ya zyada free cells hain jo common sides se connected hon. Shape kuch bhi, kahin bhi, pehli ya aakhri row chhoona zaroori nahi. Koi cell ek me ho doosre me nahi to plots alag.

`plotCount(n, m, p, pattern)` likho (Python aur C me: `plot_count`) jo ye ginti lautaye.
