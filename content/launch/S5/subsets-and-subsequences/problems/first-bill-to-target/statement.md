There are `n` cash packets, packet `i` with `a_i` rupees. Pay a bill of exactly `k` with **whole packets**.

Decide packet 1 first, then packet 2, then packet 3, and so on. For each, **try giving it first**, and skip it only if no way to finish works with it. So if some way uses packet 1, take it; among those ways, take packet 2 if one still can. Stop at the **first** way that works.

**For each of `t` bills, print the 1-based indices of that way in increasing order, or `-1` if no set of packets adds up to `k`.**

Write a recursive function `findFirst(a, i, sum, k, cur)` (in Python and C: `find_first`) that returns `true` or `false`:

- at `i = n`, return whether `sum == k`;
- otherwise add `i + 1` to `cur` and try "give packet `i`". If that returns `true`, return `true` and keep `cur`;
- else remove `i + 1` and return the result of "keep packet `i`".

When the first call returns `true`, `cur` holds the answer.
