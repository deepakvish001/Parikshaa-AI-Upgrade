At Sharma Sweets in Jaipur, Meena packs laddoos for wedding orders. An order comes as one big box of `n` laddoos. Meena splits boxes with one rule:

- a box with **more than 1** laddoo is emptied into **two new boxes**: one gets `floor(n / 2)` laddoos and the other gets `ceil(n / 2)`;
- a box with exactly **1** laddoo is not split. It is ready.

She keeps going until every box holds 1 laddoo. For example, a box of 3 becomes boxes of 1 and 2, and the box of 2 becomes two boxes of 1. That is 1 + 2 + 2 = 5 boxes in all.

You get `t` orders. **For each `n`, print how many boxes are ever made, the first box included.**

Write a function `countBoxes(n)` (in Python and C: `count_boxes`) that returns this number. If `n = 1`, the answer is `1`: the first box is the only box.

Think of it as a recursion: `countBoxes(n) = 1 + countBoxes(a) + countBoxes(b)`, where `a` and `b` are the two halves. But `n` can be up to `2 · 10^9`, and splitting every box one by one is far too slow. Find a faster way. The answer can pass `2147483647`, so use a 64-bit number (`long long` in C++ and C, `long` in Java).
