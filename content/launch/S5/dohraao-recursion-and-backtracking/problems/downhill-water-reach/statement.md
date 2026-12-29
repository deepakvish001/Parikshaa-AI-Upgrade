For a tree of tanks, find how many tanks each one can water when water only flows downhill.

`n` tanks are numbered `1` to `n` **from highest to lowest**, so a bigger number is lower. One is the **main tank**; every other tank `v` is fed from its **parent** `p_v`, above it in the tree. Water goes from tank `v` to child `c` **only if** `c > v`, never back to the parent.

The **reach** of `v` is the number of tanks that get water if it is poured into `v` alone, counting `v`.

**Print the largest reach and the sum of the reaches of all `n` tanks.**

Write `waterReach(parent)` (in Python and C: `water_reach`) that returns both.

The tree can be one chain of `10^5` tanks, too deep for plain recursion in many languages. The sum can be `5000050000`: use a 64-bit integer (`long long` in C++ and C, `long` in Java).
