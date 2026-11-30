Harish runs a kirana shop in Nagpur. The wholesaler's bill today is exactly `k` rupees. In his drawer lie `n` cash packets in a row, and packet `i` holds `a_i` rupees. He pays with **whole packets**: each packet is either given in full or kept. The packets given must add up to **exactly** `k`.

Harish has a fixed habit. He looks at packet 1 first and **tries to give it**. Only if no way to finish the bill works with packet 1, he tries again without it. Then he does the same with packet 2, then packet 3, and so on, till the last packet. He stops at the **first** way that works.

In other words, among all ways to pay exactly `k`: take packet 1 if some way uses it; among those, take packet 2 if some way still can; and so on.

You get `t` bills. **For each bill, print the 1-based indices of the packets in Harish's first way, in increasing order, separated by spaces. If no set of packets adds up to exactly `k`, print `-1`.**

Write it as a recursive function `findFirst(a, i, sum, k, cur)` (in Python and C: `find_first`) that returns `true` or `false`:

- the base case is `i = n`: every packet is decided, so return whether `sum == k`;
- otherwise add `i + 1` to `cur` and try "give packet `i`" first. If that call returns `true`, return `true` at once and keep `cur` as it is;
- if it returns `false`, remove `i + 1` from `cur` again and return the answer of "keep packet `i`".

When the first call returns `true`, `cur` holds the answer.
