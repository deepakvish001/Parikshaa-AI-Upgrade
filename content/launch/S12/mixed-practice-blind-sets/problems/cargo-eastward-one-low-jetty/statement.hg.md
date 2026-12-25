`n` islands paschim se poorab ek line me hain. Island `i` paschimi sire se `x[i]` km door hai, uski jetty ki height `h[i]` hai, uski boat `r[i]` rupaye per km leti hai, aur wahan saamaan utaarne ki fees `f[i]` rupaye hai.

Saamaan island `1` se chalta hai aur island `n` pahunchna hai. Wo **hops** me chalta hai: island `j` ki boat use poorab ke kisi bhi island `i` tak le jaati hai, `r[j] · (x[i] − x[j]) + f[i]` rupaye me. Hop **normal** hai agar `h[i] ≥ h[j]` ho, yaani jis jetty par utarte hain wo neeche nahi. Poore safar me **zyada se zyada ek** hop strictly neeche wali jetty par ja sakta hai.

**Safar ka sabse chhota total kharcha batao.**

Function `cheapestCargo(n, x, h, r, f)` likho (Python aur C me: `cheapest_cargo`) jo ise lautaye.
