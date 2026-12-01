Before Navratri, the traders of Lajpat Market in a small town want to hang one big cloth banner along their row of shops. There are `n` shops side by side, numbered `0` to `n - 1` from the left. Shop `i` is `w_i` metres wide, and the bottom of its awning is `h_i` centimetres above the road.

The banner is a rectangle. It hangs below the awnings, over a stretch of **shops next to each other**, from shop `l` to shop `r` (`l ≤ r`):

- its **width** is the total width of those shops, `w_l + w_{l+1} + ... + w_r` metres;
- its **height** can be at most the **lowest** awning in the stretch, `min(h_l, ..., h_r)` centimetres, because it must fit under every awning it passes.

So the biggest banner over the stretch `l..r` has the area `min(h_l, ..., h_r) × (w_l + ... + w_r)`, in centimetre-metres.

**Print the largest area a banner can have, over the best stretch of shops.** A stretch of one shop is allowed.

Write a function `bestArea(h, w, lo, hi)` (in Python and C: `best_area`) that returns the largest area of a banner over a stretch inside the shops `lo..hi`. The answer is `bestArea(h, w, 0, n - 1)`.

There can be `10^5` shops, so there are about `5 · 10^9` stretches. An area can reach `10^9 × 10^9 = 10^18`: use 64-bit integers (`long long` in C++ and C, `long` in Java).
