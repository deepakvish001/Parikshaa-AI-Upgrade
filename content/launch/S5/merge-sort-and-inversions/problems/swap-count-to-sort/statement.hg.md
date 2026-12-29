Tumhe students ki heights ki `t` lines di hain. Line me tum sirf **bagal me khade do students ko swap** kar sakte ho. Do drills ki cost nikaalo:

- **shortest first**: aage se heights kabhi ghat-ti nahi;
- **tallest first**: aage se heights kabhi badhti nahi.

**Same height wale students kabhi swap nahi hote**. **Har line ke liye shortest first ke, aur tallest first ke, kam se kam padosi swaps print karo.**

Galat order wale padosi joda ka ek swap theek ek kram-se-bahar pair sudhaarta hai. Isliye shortest first ka jawab aise pairs `i < j` ki ginti hai jinme `h[i] > h[j]`, yaani **inversion count**. Line me `10^5` students ho sakte hain, isliye saare pairs check karna ya ek ek swap karna bahut slow hai.

Recursive function `countInversions(a, tmp, lo, hi)` likho (Python aur C me: `count_inversions`) jo `a[lo..hi]` ko merge sort se sort kare aur inversion count lautaaye, aur **dono** drills ke liye use karo. Jawab `2^31 - 1` se bade ho sakte hain: 64-bit integers use karo.
