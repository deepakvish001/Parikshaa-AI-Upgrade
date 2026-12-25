## Problem

**Choose lucky bundles that do not overlap so that the total price of their tickets is as large as possible.**

```text
Input     Output
4 3       16
1 2 2 1
5 4 6 1
```

Tickets 1 and 2 form a lucky bundle, and tickets 3 and 4 form another. Both XOR to 3, so every ticket is sold.

## Understand The Problem

- A bundle is judged by the XOR of its numbers and paid by the sum of its prices.
- Leaving a ticket out is free but earns nothing.
- With `k = 0` every ticket can be sold.

> **Note:** The condition uses XOR and the reward uses a sum. Keep two separate prefixes for them.

## Coming Up With The Solution

### Example 1: a ticket worth skipping

Take `x = 6, 3, 6`, `v = 5, 2, 5` and `k = 6`. All three have XOR 3, and any two neighbours have XOR 5, so neither is lucky. Selling ticket 1 alone and ticket 3 alone earns 10, and ticket 2 stays on the counter.

**Why this example?** One long bundle fails, and the best plan leaves a ticket out. A plan that only cuts the row would miss it.

### Brute force

Try every way to skip and group. Even the quadratic DP over all starts needs about 1.25 billion steps.

### Optimal

Let `p` be the prefix XOR and `s` the prefix price. Then `best[i] = max(best[i−1], s[i] + max(best[j] − s[j]))` over `j` with `p[i] XOR p[j] ≥ k`. Store each `p[j]` in a binary trie, and in every node keep the largest value below it. For `p[i]`, walk from the top bit. Where `k` has a 0, one branch already gives a bigger XOR: take its stored maximum and follow the other. Where `k` has a 1, only the branch that gives a 1 can survive. The leaf you reach means XOR equal to `k`.

## Writing The Solution

Read the input, call `bestSale`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lucky-lottery-bundles-worth-mo-run]]

The time complexity is O(20 n) and the extra space is O(20 n).

Common mistake: forgetting the leaf, which drops the bundles whose XOR is exactly `k`.

**A trie answers "best value among keys with XOR at least k" in one walk.**
