## Problem

**Find the largest amount that a route of at most k links can carry with one raised link, and the fewest links for it.**

```text
Input     Output
4 4 2 5   6 2
1 2 3
2 4 6
1 3 7
3 4 1
```

Both routes from bank 1 to bank 4 carry 6 once the voucher is put on their weak link. To carry 7, a route would need two links to be raised or a link that is too small even with 5 added.

## Understand The Problem

- The amount is limited by the weakest link of the route, after raising at most one.
- Links are one-way, and there may be several between two banks.
- A route with more than k links is not allowed, however much it carries.

> **Note:** If an amount can be sent, every smaller amount can be sent too. That is why we can search on the amount.

## Coming Up With The Solution

### Example 1: a tempting long route

Take 3 banks, links 1 to 3 with limit 4, then 1 to 2 with 9 and 2 to 3 with 9, and `b = 0`. With `k = 2` the long route carries 9. With `k = 1` only the direct link is allowed, so the answer is 4 with 1 link.

**Why this example?** It shows that the hop limit can force a smaller amount, so a widest path alone is not enough.

### Brute force

List every route of at most k links and try the voucher on each link. The number of routes grows exponentially, far too slow for 20000 banks.

### Optimal

Fix an amount x. A link is free if its limit is at least x, needs the voucher if only `limit + b` reaches x, and is useless otherwise. Run a BFS over states (bank, voucher used). The first time bank n appears gives the fewest links, which must be at most k. Binary search for the largest good x between 1 and 2 billion. The fewest links of the last good x are the second number.

## Writing The Solution

Read the input, call `largestTransfer`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:relay-transfer-limit-with-one-run]]

The time complexity is O((n + m) log C) and the extra space is O(n + m).

Common mistake: keeping one visited mark per bank. Reaching a bank without spending the voucher and reaching it after spending it are different situations.

**When the answer is monotone, guess it and check the guess with a BFS over a richer state.**
