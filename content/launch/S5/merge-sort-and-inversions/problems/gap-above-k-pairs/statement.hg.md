Ek nayi train chalne se pehle railway ek purane track ki jaanch kar rahi hai. Track ke saath `n` marker posts par, kram se, engineers ek tay reference level se rail ki oonchai micrometres me naapte hain: `a[1], a[2], ..., a[n]`. Jo post reference level se neeche hai, use negative number milta hai.

Engineer Farida posts ke pairs `i < j` dekhti hain (post `i` pehle aata hai). Wo pair ko **drop pair** kehti hain agar pehla post doosre se `k` se zyada ooncha ho:

`a[i] − a[j] > k`

Seema `k` negative ho sakti hai. Jaise, `k = −1` par niyam `a[i] − a[j] ≥ 0` hai: har wo pair gina jaata hai jisme baad wala post ooncha nahi hai, barabar oonchai bhi.

**Drop pairs gino.** Agar ek bhi nahi hai, to `0` print karo.

`n = 2 · 10^5` par lagbhag `2 · 10^10` pairs hain, isliye unhe ek-ek karke nahi jaanch sakte. Ye khiske hue inversion count jaisa hai, aur merge sort ise karta hai:

- `sortCount(a, lo, hi, k)` likho (Python me `sort_count(a, tmp, lo, hi, k)`, C me `sort_count`). Ye `a[lo..hi]` ko merge sort se sort karta hai aur `a[lo..hi]` ke andar drop pairs ki ginti lautata hai.
- `countDropPairs(a, k)` likho (Python aur C me: `count_drop_pairs`). Ye `sortCount(a, 0, n − 1, k)` lautata hai.

Sizes par dhyaan do: `a[j] + k` `3 · 10^9` tak ja sakta hai, `2147483647` se aage, aur jawab `2 · 10^10` paar kar sakta hai. 64-bit numbers lo (C++ aur C me `long long`, Java me `long`).
