Farida binds books by hand. The spine of her next book must be exactly `w` millimetres thick. She has `n` kinds of paper sections. A section of kind `i` is `t[i]` millimetres thick, and she has as many of each kind as she likes. All the `t[i]` are different.

A **mix** says how many sections of each kind she uses. The order in which she sews them does not matter, so two mixes are different only if some kind is used a different number of times.

**Count the mixes whose total thickness is exactly `w`, modulo `1000000007`.**

Write the function `countMixes(w, t)` (in Python and C: `count_mixes`) that returns this count.
