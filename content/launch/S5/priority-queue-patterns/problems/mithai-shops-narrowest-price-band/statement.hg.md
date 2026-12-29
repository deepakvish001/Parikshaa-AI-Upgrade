`k` shops hain; shop `j` `m[j]` daamon par trays bechta hai, non-decreasing order me (daam repeat ho sakta hai). **Price band** `[lo, hi]` **good** hai agar har shop ka kam se kam ek daam `p` ho jisme `lo ≤ p ≤ hi`. Width `hi − lo` hai; width 0 chalti hai: ek daam har shop bechti ho to `[p, p]` good hai.

**Har festival ke liye sabse patla good band `lo hi` print karo, aur kitne alag good bands ki wahi sabse chhoti width hai.** Kai hon to sabse chhote `lo` wala print karo. Aise do bands alag hain agar unke `lo` alag hon.

`t` festivals hain. `narrowestBand(shops)` function likho (Python aur C me: `narrowest_band`) jo ek festival ke `lo`, `hi` aur ginti lautaaye. `10^5` tak daam aur `10^5` shops ho sakte hain, isliye har possible `lo` ke liye har shop check karna bahut slow hai.
