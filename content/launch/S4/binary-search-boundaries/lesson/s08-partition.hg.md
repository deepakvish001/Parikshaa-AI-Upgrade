2 sorted arrays, size n ka A aur size m ka B. Hume dono ki milakar k-th sabse chhoti value chahiye, ya unka median, **unhe merge kiye bina**. Merge O(n + m) leta hai; binary search O(log n).

**Idea: ek partition.** Dono arrays ki milakar k sabse chhoti values A ki pehli i values aur B ki pehli j = k − i values hain, kisi i ke liye. Sirf i pata nahi. Hum kisi array me jitna hai usse zyada nahi le sakte, to i `max(0, k - m)` se `min(k, n)` tak chalta hai.

Split kab sahi hai? Jo bhi value li, wo har chhodi hui value se zyada nahi honi chahiye. 1 array ke andar ye muft hai, kyunki wo sorted hai. 2 arrays ke beech 2 checks chahiye: `A[i - 1] <= B[j]` aur `B[j - 1] <= A[i]`. Jo value maujood nahi, wo "li hui" taraf minus infinity aur "chhodi hui" taraf plus infinity ginti hai.

**Predicate.** `ok(i)` ko `B[j - 1] <= A[i]` maano: "A se i values lena kaafi hai". i badhne par `A[i]` badhta hai aur `B[j - 1]` ghat-ta hai, kyunki j ghat-ta hai. To ok F…F T…T hai, aur hume uska first true chahiye. `i = min(k, n)` par ye hamesha true hai: ya to j = 0 aur koi `B[j - 1]` nahi, ya i = n aur koi `A[i]` nahi. To range ka wo end default hai. First true i par ok(i − 1) false tha, matlab `B[j] > A[i - 1]`: doosra check bhi sahi hai. Tab k-th sabse chhoti value cut se theek pehle ki 2 values me badi wali hai, `max(A[i - 1], B[j - 1])`.

**Median.** Total T = n + m maano. Agar T odd hai, to median k = (T + 1) / 2 ke liye k-th sabse chhoti value hai. Agar T even hai, to ye k = T / 2 aur k = T / 2 + 1 wali k-th values ka average hai. Tab bhi 1 search kaafi hai: k = T / 2 ke cut ke baad agli value `min(A[i], B[j])` hai. Hal kiya udaharan 4 bas search do baar bulata hai.

**Hal kiya udaharan 4** input se marks ki 2 sorted lists padhta hai. Sample me A = `35 48 52 61 70 84 93` aur B = `40 44 58 66 77 90` hain, 13 marks, to median 7th sabse chhoti value hai, k = 7. i 1 se 7 tak chalta hai.

| lo | hi | mid = i | j | `B[j - 1]` | `A[i]` | ok? | move |
|---|---|---|---|---|---|---|---|
| 1 | 7 | 4 | 3 | 58 | 70 | haan | ans = 4, hi = 3 |
| 1 | 3 | 2 | 5 | 77 | 52 | nahi | lo = 3 |
| 3 | 3 | 3 | 4 | 66 | 61 | nahi | lo = 4 |

Jawab i = 4 aur j = 3 hai: A se `35 48 52 61` aur B se `40 44 58`. Median max(61, 58) = 61 hai, 3 probes ke baad. Phir program 1 se 13 tak har k ko ek seedhe merge se check karta hai. Input badlo: 1 list khaali karo, ya even total do, aur ye lower median, upper median aur unka average print karta hai.
