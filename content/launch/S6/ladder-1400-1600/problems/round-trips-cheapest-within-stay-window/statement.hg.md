**`K` sabse saste round trips ke daam, saste se mehenge order me, batao.**

- `n` dino me din `i` ki **jaane** wali flight `a[i]` ki hai, aur din `j` ki **wapsi** wali `b[j]` ki.
- Round trip dino ka pair `(i, j)` hai jisme `lo ≤ j - i ≤ hi`: rukna kam se kam `lo` aur zyada se zyada `hi` din. Daam `a[i] + b[j]` hai.
- Alag dino wale trips alag hain chahe daam barabar ho, isliye ek daam kai baar aa sakta hai.
- `K` se kam trips hon to sab likho. Ek bhi na ho to jawab sirf `-1` hai.

`cheapestTrips(K, lo, hi, a, b)` likho (Python aur C me: `cheapest_trips`) jo daamon ki list lautaye.
