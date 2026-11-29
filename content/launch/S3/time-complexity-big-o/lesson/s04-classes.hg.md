Kuch Big-O classes lagbhag har program ko cover kar leti hain. Ye rahin, sabse tez se sabse dheemi tak, n = 10^6 par steps ke saath (aakhri 2 ke liye chhota n).

| Class | Naam | Aam code | Steps |
|---|---|---|---|
| O(1) | constant | `a[i]` padhna, formula n(n + 1)/2 lagana | 1 |
| O(log n) | logarithmic | binary search, halving loop | lagbhag 20 |
| O(√n) | square root | √n tak divisors aazmana | 1000 |
| O(n) | linear | array par ek pass | 10^6 |
| O(n log n) | n log n | sorting, multiples wala loop | lagbhag 2 · 10^7 |
| O(n²) | quadratic | har pair check karna | 10^12 |
| O(2^n) | exponential | har subset aazmana | n = 20 par lagbhag 10^6 |
| O(n!) | factorial | har kram aazmana | n = 10 par lagbhag 3.6 · 10^6 |

Table upar se neeche padho: bade n par **1 < log n < √n < n < n log n < n² < 2^n < n!**. n log n se n² ki chhalang wahi hai jo zyada tar contest problems ka faisla karti hai: n = 10^6 par ye second ke ek hisse aur ghanton ka farak hai. Aakhri 2 rows itni tez badhti hain ki sirf chhote n par chalti hain, 2^n ke liye lagbhag 25 tak aur n! ke liye lagbhag 11 tak.

**Best, worst aur average case.** Ek hi code same size ke alag inputs par alag kaam kar sakta hai. n numbers ke array me x ka linear search lo. Agar x pehla element hai, to 1 tulna lagti hai: ye **best case** hai. Agar x hai hi nahi, to n tulna lagti hain: **worst case**. Agar x kisi random jagah par hai, to average me lagbhag n/2: **average case**. Jab log kehte hain "linear search O(n) hai", to unka matlab worst case hota hai. Tumhare liye wahi matter karta hai, kyunki judge ke paas hamesha ek test hoga jo use chhuye.
