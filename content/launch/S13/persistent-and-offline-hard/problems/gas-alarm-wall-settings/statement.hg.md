**Alarm settings ke grid ko sabse kam kharche me aise badlo ki rows aur columns kabhi na ghatein.** Mine me `r` levels hain, level `1` upar, har ek par `c` alarms west se east `1` se `c`. Level `i` ka alarm `j` `a[i][j]` par set hai.

Dono rules sahi hon:

- ek level par, west se east, koi setting pichhli se chhoti na ho;
- seedha neeche, koi setting upar wale level ke same number se chhoti na ho.

Koi bhi whole number set kar sakte ho. Level `i` ke alarm `j` ko 1 unit upar ya neeche karne ka `w[i][j]` rupaye, yaani `a` se `b` ka kharcha `w[i][j] · |a - b|`.

`leastCost(r, c, a, w)` likho (Python aur C me: `least_cost`) jo ye kharcha lautaye.
