An auditor checks the old wage register of a weavers' cooperative. It names `n` weavers and has `m` lines, in order. Line `i` is `(a, b, d)`: "weaver `a` had `d` rupees more savings than weaver `b`".

The auditor suspects that some lines are wrong. A **stretch** is a group of lines `l, l+1, ..., r` that stand one after another. A stretch **can be true** if there is some choice of savings for all weavers that satisfies every line of the stretch at the same time. Savings may be any whole numbers, also negative ones.

**Count the stretches that can be true.**

Write the function `countStretches(n, lines)` (in Python and C: `count_stretches`) that returns this count.
