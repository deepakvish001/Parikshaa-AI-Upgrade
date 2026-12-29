Wo floor nikaalo jahan se `a` ke power tower ka value modulo `m` hamesha same rehta hai.

- Floor `1` par number `a` hai. Har upar ki floor par `a` ki power neeche wali floor ka number: floor `2` par `a^a`, floor `3` par `a^(a^a)`, aur aise hi bina ant ke.
- Har floor par marks `0` se `m - 1` wala dial hai, jo floor ke number modulo `m` par hai.
- Kisi floor se upar saare dials same mark par hain.

**Wo sabse neeche wali floor `H` batao jisse `H` se upar har floor same mark dikhaye, aur wo mark bhi.**

Function `steadyFloor(a, m)` likho (Python aur C me: `steady_floor`) jo `H` aur mark lautaye. Har tower ke liye ye ek baar call hota hai.
