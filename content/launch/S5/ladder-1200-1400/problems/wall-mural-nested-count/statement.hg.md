`0` se `10^6` metre tak marked deewar par `n` murals hain. Mural `i` **metre `l[i]` se metre `r[i]`** tak hai. Murals overlap kar sakte hain.

Mural `j`, mural `i` ke **andar** hai jab `l[i] ≤ l[j]` aur `r[j] ≤ r[i]`. Sira same hona chalta hai: `2` se `4` wala `2` se `6` ke andar hai.

**Har mural ke liye print karo ki kitne doosre murals uske andar hain.**

Koi do murals ka `l r` jodaa same nahi. Mural khud ke andar kabhi nahi gina jaata.

`countInside(l, r)` function likho (Python aur C me: `count_inside`) jo input ke order me har mural ki ginti lautaaye. `5 · 10^4` murals ho sakte hain, isliye har joda check karna bahut slow hai.
