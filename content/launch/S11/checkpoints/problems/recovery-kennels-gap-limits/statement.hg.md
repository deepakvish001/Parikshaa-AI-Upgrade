Ek animal hospital ke recovery ward me `n` kennels ek lambi deewar ke saath rakhe hain, number `1` se `n` tak. Kennel `i` abhi position `x_i` par hai.

Head vet ko nayi positions chahiye. `1` se `n - 1` tak har `i` ke liye, kennel `i + 1`, kennel `i` ke daayein (ya usi nishaan par) kam se kam `lo_i` aur zyada se zyada `hi_i` door hona chahiye. Yaani `lo_i ≤ y_{i+1} - y_i ≤ hi_i`, jahan `y_i` kennel `i` ki nayi position hai. Nayi positions integers hain, aur line par kahin bhi ho sakti hain, negative bhi.

Kennel `i` ko khiskane ka cost `|y_i - x_i|` hai.

**Sabse chhota total cost nikaalo.**

Function `minShift(x, lo, hi)` likho (Python aur C me: `min_shift`).
