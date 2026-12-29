You start with `w` rupees and have `n` stall ideas, numbered 1 to `n`. To start stall `i` you need **at least `c[i]` rupees in hand** (only shown, not spent). When it ends, you gain a profit of `p[i]`. Run **at most `k` stalls**, one after another, each at most once; you may stop early.

**Print the largest amount of money you can have at the end.**

Write the function `bestMoney(c, p, k, w)` (in Python and C: `best_money`), which returns that amount.

The money can pass `2147483647`: use a 64-bit number (`long long` in C++ and C, `long` in Java).
