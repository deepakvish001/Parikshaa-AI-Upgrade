Ek pahadi rajya `n` ropeway stations jodega. Station `i` ka ek **start load** `a[i]` aur ek **stop load** `b[i]` hai.

Ropeway **kisi bhi** do alag stations `i` aur `j` ke beech ban sakta hai. `i` se `j` ki trip ko `a[i] + b[j]` units power chahiye, aur `j` se `i` ki trip ko `a[j] + b[i]` units. Ek hi motor dono direction chalata hai, to ropeway ka kharcha in dono me se **bada** number hai.

**Ropeways ka sabse kam total kharcha batao jisse har station se har doosre station tak pahunch sakein,** chahe raaste me ropeway badalna pade.

Function `ropewayCost(n, a, b)` likho (Python aur C me: `ropeway_cost`) jo ye kharcha lautaye. `a[0]` aur `b[0]` pehle station ke hain.
