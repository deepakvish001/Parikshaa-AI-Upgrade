Count the mixes of paper sections with total thickness exactly `w`, modulo `1000000007`.

- There are `n` kinds. A section of kind `i` is `t[i]` millimetres thick, and there are as many of each as you like. All `t[i]` are different.
- A **mix** says how many sections of each kind are used.
- Order does not matter: two mixes differ only if some kind is used a different number of times.

**Return the number of mixes modulo `1000000007`.**

Write the function `countMixes(w, t)` (in Python and C: `count_mixes`) that returns this count.
