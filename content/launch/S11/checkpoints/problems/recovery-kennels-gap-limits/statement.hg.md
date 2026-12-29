`n` kennels ko nayi positions par le jaane ka sabse chhota total cost nikaalo.

- Kennels `1` se `n` numbered hain. Kennel `i` abhi `x_i` par hai.
- `1` se `n - 1` tak har `i` ke liye nayi positions me `lo_i ≤ y_{i+1} - y_i ≤ hi_i` hona chahiye, jahan `y_i` kennel `i` ki nayi position hai. Yaani kennel `i + 1`, kennel `i` ke daayein ya usi nishaan par, in limits me.
- Nayi positions integers hain aur line par kahin bhi ho sakti hain, negative bhi.
- Kennel `i` ko khiskane ka cost `|y_i - x_i|` hai.

Function `minShift(x, lo, hi)` likho (Python aur C me: `min_shift`). **Sabse chhota total cost return karo.**
