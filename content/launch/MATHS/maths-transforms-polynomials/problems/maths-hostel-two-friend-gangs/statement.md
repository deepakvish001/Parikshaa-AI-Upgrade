Students are all different. In one **arrangement** they are split into non-empty **gangs**, and every gang has some inner structure; the number of possible structures of a gang depends only on its size, and every gang chooses on its own. `g[m]` is the total number of arrangements of `m` students, modulo `998244353`; there is one arrangement of zero students.

**For every `m` from 1 to `n`, find how many arrangements of `m` students have exactly two gangs**, modulo `998244353`. The gangs have no names or order.

Write the function `twoGangs(n, g)` (in Python and C: `two_gangs`) that returns the `n` answers. `g[0]` is 1.
