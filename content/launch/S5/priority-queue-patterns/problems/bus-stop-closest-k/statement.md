`n` students live along a road. Student `i` (roll number, 1 to `n`) lives at `h[i]` metres from the school gate (negative is west). A van stops once at point `T` and has `k` seats. They go to the `k` students **closest to the stop**, by distance `|h[i] - T|`; on a tie the **smaller roll number** wins.

**Print the roll numbers of the `k` students, closest first** (equal distance: smaller roll number first).

Write the function `closestK(h, T, k)` (in Python and C: `closest_k`), which returns the roll numbers in that order.

Points can be up to `1500000000` metres on either side, so a distance can reach `3000000000`, which does not fit in a 32-bit `int`: use a 64-bit number (`long long` in C++ and C, `long` in Java).
