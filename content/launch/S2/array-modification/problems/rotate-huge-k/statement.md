The Simhastha mela in Ujjain has `t` giant wheels. Each wheel has `n` cabins, and each cabin has a number painted on it. The ground staff write down the cabin numbers in a row, starting with the cabin at the boarding gate and going round the wheel.

Every wheel has a step counter. One step turns the wheel by one cabin. A wheel that turns **left** (`L`) moves every cabin one place towards the start of the row, and the first cabin goes to the end. A wheel that turns **right** (`R`) moves every cabin one place towards the end of the row, and the last cabin comes to the front. The counters have been running for years, so a counter `k` can be as big as `10^18`.

**For each wheel, print the row of cabin numbers after `k` steps in its direction.**

Turning one step at a time is far too slow. Notice that after `n` steps a wheel is back where it started, so only `k % n` steps matter.

Write the function `rotateHuge(a, k, d)`. It gets the array `a` of cabin numbers, the counter `k` and the direction `d` (`'L'` or `'R'`), and changes `a` **in place**, in `O(n)` time. It returns nothing. The program around it reads the input, calls your function for each wheel, and prints `a` after the call, on one line with single spaces.

`k` can be 0; then the row does not change. In C++ and Java, `k` needs a 64-bit type.
