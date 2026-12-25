## Problem

**Toggle all pairs inside groups of exactly `k` members, and find the fewest friend pairs that can stay.**

```text
Input   Output
2       1
5 3 4   0
1 2
2 3
3 4
4 5
6 4 2
1 2
3 4
```

With `k = 3` members 1 and 5 keep an odd number of friends, so one pair must stay. With `k = 4` only the parity of 2 pairs is kept, so 0 stay.

## Understand The Problem

- A stage member changes `k - 1` friendships in one trick.
- One trick changes `k(k - 1) / 2` pairs in all.
- An even change protects a parity.

> **Note:** The rule `k ≤ n - 2` matters. With fewer free members other things are protected too.

## Coming Up With The Solution

### Example 1: a triangle under k = 5

Take 7 members, `k = 5` and friends 1-2, 2-3, 1-3. Nobody has an odd number of friends, so 0 pairs would fit the members. But 3 pairs are odd in total, and 10 pairs change per trick. The total stays odd. One or two pairs always make odd members, so the answer is 3.

**Why this example?** It is the one place where both protected facts fight.

### Brute force

Walk over all friend lists that tricks can reach. With 8 members there can be 268 million.

### Optimal

Small runs suggest it, and linear algebra proves it: nothing but these two parities is protected. For `k mod 4 = 2` the answer is 0. For 0 it is `m mod 2`. For 3, pair up the odd members, half of them. For 1, take this half too. If its parity differs from `m`, send one pair through a third member, which adds 1. With no odd member, a triangle is needed: 3.

## Writing The Solution

Read the input, call `fewestPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:magic-show-friends-and-strange-run]]

The time complexity is O(n + m) and the extra space is O(n).

Common mistake: treating all odd `k` alike.

**Count how much one move changes; every even count is a protected parity.**
