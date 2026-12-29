Har village ko exchange maan kar sabse kam total cable kharcha nikaalo.

- `n` villages `n - 1` roads se tree me jude hain. Road `i` `u` aur `v` ko jodti hai, aur uske saath ek cable ka kharcha `w` rupaye hai.
- Exchange ek village `r` me hai. Har doosre village ko eklaute raaste se apna connection chahiye. Ek cable zyada se zyada `K` connections le jaati hai.
- To `s` villages wali road ko `s / K` cables chahiye, upar round karke.
- **Exchange se shuru hone wala ek path** chun sakte ho jo kisi village par do baar na aaye. Uski roads ki saari cables free hain. Path khaali bhi ho sakta hai.

**Har village `r` ke liye batao ki exchange `r` me ho to sabse kam total kharcha kya hai.**

Function `exchangeCosts(n, K, roads)` likho (Python aur C me: `exchange_costs`) jo `r = 1, 2, ..., n` ke `n` kharche lautaye.
