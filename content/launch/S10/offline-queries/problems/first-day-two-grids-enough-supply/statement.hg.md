Har sawaal ke liye wo pehla din nikaalo jab substations `a` aur `b` ke grids milkar kam se kam `need` de sakein.

`n` substations hain, substation `i` `c_i` units de sakta hai. Din `i` par `i`-wi nayi line do substations jodti hai.

Lines se, seedhe ya doosron ke zariye, jude substations ek **grid** hain, jo apne substations ka total de sakta hai.

Kisi din ka **joint supply** `a` ke grid ka total plus `b` ke grid ka total hai. Dono ek hi grid me hon to wo grid **ek hi baar** ginta hai.

**Wo pehla din lautao jab joint supply kam se kam `need` ho.** Din `0` matlab kisi line se pehle. Kabhi na ho to `-1`.

Function `firstDays(supply, us, vs, asks_a, asks_b, needs)` likho (Python aur C me: `first_days`) jo har sawaal ka ek din lautaye.
