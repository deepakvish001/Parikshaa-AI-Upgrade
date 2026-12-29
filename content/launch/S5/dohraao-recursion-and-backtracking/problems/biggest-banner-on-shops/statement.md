Find the largest rectangle that fits under a row of awnings of different heights and widths.

`n` shops stand side by side, numbered `0` to `n - 1`. Shop `i` is `w_i` metres wide, and its awning is `h_i` centimetres above the road.

A banner hangs over shops **next to each other**, `l` to `r` (`l ≤ r`). Its width is `w_l + w_{l+1} + ... + w_r`, and its height at most the lowest awning, `min(h_l, ..., h_r)`. So its area is `min(h_l, ..., h_r) × (w_l + ... + w_r)`.

**Print the largest area of a banner over the best stretch `l..r`.** One shop is allowed.

Write `bestArea(h, w, lo, hi)` (in Python and C: `best_area`) that returns the largest area over a stretch inside shops `lo..hi`. The answer is `bestArea(h, w, 0, n - 1)`.

There can be `10^5` shops, about `5 · 10^9` stretches. An area can reach `10^9 × 10^9 = 10^18`: use 64-bit integers (`long long` in C++ and C, `long` in Java).
