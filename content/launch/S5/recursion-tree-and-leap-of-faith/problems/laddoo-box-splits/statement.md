A box of `n` laddoos is split by one rule: a box with **more than 1** laddoo is emptied into **two new boxes**, of `floor(n / 2)` and `ceil(n / 2)`; a box with exactly **1** is not split. This goes on until every box holds 1. So a box of 3 gives 1 and 2, then 2 gives 1 and 1: 5 boxes in all.

**For each of `t` orders `n`, print how many boxes are ever made, the first one included** (`1` if `n = 1`).

Write a function `countBoxes(n)` (in Python and C: `count_boxes`). It is a recursion, `countBoxes(n) = 1 + countBoxes(a) + countBoxes(b)` for the halves `a` and `b`, but `n` can be `2 · 10^9`, and splitting every box one by one is far too slow. Find a faster way. The answer can pass `2147483647`: use a 64-bit number (`long long` in C++ and C, `long` in Java).
