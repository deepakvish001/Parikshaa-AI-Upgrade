**Wo sabse chhoti range `R` batao jiske liye docks aise lag sakein ki har drop point safe ho.**

- `n` drop points hain, aur point `i`, `(x[i], y[i])` par hai.
- Tum zyada se zyada `k` docks laga sakte ho, har ek **corridor par** (line `y = 0`) kahin bhi, kisi bhi real position par.
- Drop point safe hai agar kam se kam ek dock usse seedhi doori me `R` ya usse kam par ho.

Function `minRange(x, y, k)` likho (Python aur C me: `min_range`) jo `R` lautaye.
