Ek airline agle `n` dino ke fares dikhati hai. Din `i` ki **jaane** wali flight `a[i]` ki hai, aur din `j` ki **wapsi** wali flight `b[j]` ki.

Round trip dino ka ek pair `(i, j)` hai jisme rukna kam se kam `lo` aur zyada se zyada `hi` din ka ho: `lo ≤ j - i ≤ hi`. Uska daam `a[i] + b[j]` hai.

Ek travel portal sabse saste trips dikhana chahta hai. **`K` sabse saste round trips ke daam, saste se mehenge kram me, batao.** Alag dino wale do trips alag trips hain, chahe daam barabar ho, isliye ek daam kai baar aa sakta hai. `K` se kam trips hon to sab likho. Ek bhi na ho to jawab sirf `-1` hai.

Function `cheapestTrips(K, lo, hi, a, b)` likho (Python aur C me: `cheapest_trips`) jo daamon ki list lautaye.
