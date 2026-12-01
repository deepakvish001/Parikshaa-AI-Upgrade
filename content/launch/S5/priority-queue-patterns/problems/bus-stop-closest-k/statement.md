Every morning a school van picks up students for the Sunrise Public School in Nagpur. All `n` students live along one long straight road. Student number `i` (the roll number, from 1 to `n`) lives at point `h[i]` on the road, measured in metres from the school gate: a negative number means the house is west of the gate, a positive one means east.

Today the van will stop only once, at point `T`, and it has `k` seats. The driver, Salim bhai, gives the seats to the `k` students who live **closest to the stop**. The distance of student `i` is `|h[i] - T|`.

If two students are at the same distance, the one with the **smaller roll number** gets the seat first.

**Print the roll numbers of the `k` students who get a seat, closest first.** Students at the same distance are printed in increasing roll number.

Write the function `closestK(h, T, k)` (in Python and C: `closest_k`), which returns the `k` roll numbers in that order.

Points can be far apart, up to `1500000000` metres on either side, so a distance can reach `3000000000`. That does not fit in a 32-bit `int`: use a 64-bit number (`long long` in C++ and C, `long` in Java).
