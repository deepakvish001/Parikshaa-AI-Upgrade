`f` ka root do tareeko se dhundo, sirf utne calls ke saath jitne rules allow karte hain.

Setting $x$ par pressure ki galti $f(x)$ hai; **test run** matlab `f` ka ek call. `slope` ka call bhi ek run gina jaata hai.

**Do functions likho.** Dono sabse nayi setting aur ek word return karte hain: `found`, `spent` ya `flat`.

**`by_chord(f, x0, x1, tol, limit)`** slope kabhi nahi dekhta. `x0` chalao, phir `x1`. Phir aakhri do chali settings se repeat karo:

1. Nayi miss me $|f| \le$ `tol` ho to `found` ke saath ruko.
2. `limit` runs ho chuke hon to `spent`.
3. Aakhri do readings me farak $10^{-9}$ tak ho to `flat`.
4. Aakhri do points se line kheencho aur jahan wo 0 se mile wo setting chalao.

**`by_slope(f, slope, x1, tol, limit)`** `x1` chalata hai, phir repeat:

1. Nayi miss me $|f| \le$ `tol` ho to `found`.
2. `limit` runs ho chuke hon to `spent`.
3. Nayi setting par `slope` padho; size $10^{-9}$ tak ho to `flat`.
4. Ab `limit` runs ho gaye hon to `spent`.
5. Is slope wali nayi point se guzarti line jahan 0 se mile wo setting chalao.

`f` aur `slope` ek number lete aur dete hain. Aas paas ka program **har call** ginta hai, ginti print karta hai aur koi extra call nahi chahta.
