There are `n` actors; actor `i` asks a fee of `fee[i]` rupees, and pair `(u, v, w)` adds `w` points of chemistry **if both `u` and `v` are hired**. Hire any group of at least one actor. **Find the largest possible value of a group, and the largest group that has this value.**

- The **value** of a group is its total chemistry divided by its total fee.
- It can be shown that there is exactly one largest such group.

Print the value as a fraction `p/q` in lowest terms, as the two numbers `p` and `q`. A value of zero is `0 1`.

Write the function `bestGroup(n, fee, pairs)` (in Python and C: `best_group`).
