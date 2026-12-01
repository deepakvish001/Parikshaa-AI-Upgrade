Anaya is running stalls at her college fest in Kochi, one after another, to raise money for the drama club. She starts with `w` rupees. There are `n` stall ideas, numbered from 1 to `n`: a chai stall, a mehendi corner, a book swap, and so on.

To start stall `i`, a supplier wants to see that Anaya has **at least `c[i]` rupees in hand**. She only shows the money; she does not spend it. When the stall is over, she has earned a profit of `p[i]` rupees, which is added to her money.

The fest is short: she can run **at most `k` stalls**, one after another, and each idea at most once. She may also stop early.

**Print the largest amount of money Anaya can have at the end.**

Write the function `bestMoney(c, p, k, w)` (in Python and C: `best_money`), which returns that amount.

The money can pass `2147483647`: use a 64-bit number (`long long` in C++ and C, `long` in Java).
