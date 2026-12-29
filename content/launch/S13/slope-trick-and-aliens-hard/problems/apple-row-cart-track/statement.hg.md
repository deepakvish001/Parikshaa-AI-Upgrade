**`1` se `n - 1` tak har gap `i` ke liye sabse kam total payment batao jab `k` stretches me gap `i` par cut hona zaroori ho.** `n` ped ek line me, ped `i` par `a[i]` kg seb.

Line theek `k` stretches me kat-ti hai, har ek me ek ya zyada padosi ped, har gang ke liye ek, har ped theek ek me. `x` kg todne wali gang `x · x` rupaye leti hai.

Gaadi ka raasta gap `i` (ped `i` aur `i + 1` ke beech) se jaata hai, to ek stretch ped `i` par khatam aur agla `i + 1` se shuru. Har gap alag sawaal hai.

`trackCosts(n, k, a)` likho (Python aur C me: `track_costs`) jo `n - 1` jawab kram se de.
