Our school fest has one rule for big jobs: **split them**. A job has a **size** `n`, a whole number.

- A job of size `n ≥ 1` costs `n^c` units of work at its own level: the person who holds it plans it and checks it.
- Then that person splits it into `a` smaller jobs, each of size `floor(n / b)`, and hands each one to a new helper.
- A job of size `0` costs nothing and is not split any more.

Every helper follows the same rule. So one job grows into a whole **tree** of jobs. For example, with `a = 2`, `b = 2`, `c = 1` and `n = 5`: the job of size 5 costs 5 and makes two jobs of size 2; each of those costs 2 and makes two jobs of size 1; each job of size 1 costs 1 and makes two jobs of size 0. The total is `5 + 2 · 2 + 4 · 1 = 13`.

You get `t` questions. Each has four numbers `a`, `b`, `c`, `n`. **For each question, print the total work of the whole tree, modulo `1000000007`.**

Write a recursive function `treeCost(a, b, c, n)` (in Python and C: `tree_cost`) that returns this total.

The tree can be huge: with `a = 8`, `b = 10` and `n = 10^18`, the bottom level alone has `8^18` jobs. You cannot visit every job. But every child of a job has the **same** size, so their costs are the same too.

Keep `n` in a 64-bit number (`long long` in C++ and C, `long` in Java, `BigInt` in JavaScript). Take the modulo before you multiply two big numbers: `n · n` with `n = 10^18` does not fit in 64 bits.
