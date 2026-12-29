**Har regatta ke liye batao: agar sirf wahi regatta chhoot jaata to final rating kya hoti?**

- Sailor `start` rating se shuru karta hai aur `n` regattas sail karta hai jinki performances `perf[0..n−1]` hain.
- Rating `r` aur performance `p` ho to nayi rating **`(3·r + p) / 4`, neeche round karke** hai.
- Chhooti regatta rating nahi badalti, aur baaki saari performances waisi hi rehti hain.

Function `ratingsWithoutOne(start, perf)` likho (Python aur C me: `ratings_without_one`) jo `n` final ratings lautaye, har chhooti regatta ke liye ek.
