**Print a list of `n` roll numbers as it looks after `k` days.**

Each day the roll number at the top does lunch duty and then moves to the bottom; everybody else moves up one place.

`k` can be much bigger than `n`, so playing the days one by one is too slow. After `n` days the list is back where it started.

Write the function `rotateLeft(a, k)`. It gets the array `a` and the number `k`, and returns a **new array** with the list after `k` days. Do not change `a`. The surrounding program prints the returned array on one line with single spaces.

If `k` is 0, the list does not change. 2 students never share a roll number.
