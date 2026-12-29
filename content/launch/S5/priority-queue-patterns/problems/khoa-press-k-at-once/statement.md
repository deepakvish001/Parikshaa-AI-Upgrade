`n` lumps of khoa weigh `w[i]` grams each. A press takes **at least 2 and at most `k` lumps** and squeezes them into one. The effort of one press is the **total weight** of the lumps put in, and a pressed lump can be pressed again later.

**Print the smallest total effort to press all `n` lumps into one block** (0 if there is only one lump).

Write the function `minPressCost(w, k)` (in Python and C: `min_press_cost`), which returns that total.

The total can pass `2147483647`: use a 64-bit number (`long long` in C++ and C, `long` in Java).
