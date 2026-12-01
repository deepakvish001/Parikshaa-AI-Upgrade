- **Aadha karna**: sorted data par beech se 1 compare range ka aadha phenk deta hai. Zyada se zyada floor(log2 n) + 1 probes: 10^6 values ke liye 20, 10^9 ke liye 30.
- **Template**: `lo = 0`, `hi = n - 1`, `while (lo <= hi)`, `mid = lo + (hi - lo) / 2`, 3-way compare, `lo = mid + 1` ya `hi = mid - 1`, aur loop khatam hone par -1.
- **Invariant**: agar x array me hai, to `[lo, hi]` me hai. Loop khatam hone par `lo` insertion point hai.
- **Traps**: `(lo + hi) / 2` overflow hota hai; `lo = mid` jaisa move hamesha ghoom sakta hai; `lo < hi` aakhri cell chhod deta hai.
- **Library**: C++ `lower_bound` / `upper_bound` iterators lautate hain, to `a.begin()` ghatao, aur ginti `upper - lower` hai. Java `Arrays.binarySearch` hamara template hai: duplicates par koi bhi copy, gayab par −(insertion point) − 1. Apna `lowerBound` usi loop aur ek `ans` variable se likho.
- **Dry run**: har probe ke liye `lo`, `hi`, `mid` aur `a[mid]` likho; har row me range chhoti honi chahiye.

**Aage kya hai.** Agla chapter, `binary-search-boundaries`, pehli aur aakhri occurrence dhoondhta hai, aur wo pehla index jahan koi bhi haan/na test haan ban jaata hai. Uske baad aata hai **answer par binary search**: index ki jagah ek number par search, jaise sabse chhoti speed ya sabse bada size.

Neeche wala revision card template aur uske traps 1 jagah rakhta hai. Problems se pehle ise ek baar aur dekh lo.
