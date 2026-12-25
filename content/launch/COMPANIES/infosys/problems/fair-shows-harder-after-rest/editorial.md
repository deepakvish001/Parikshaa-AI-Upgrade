## Problem

**Find the most coins from shows whose difficulty rises in a band, with a rest between them.**

```text
Input     Output
5 1 3 1   15
2 5
3 8
4 4
5 7
7 2
```

Show 2 gives 8 coins and show 4 gives 7. Show 4 may follow show 2 because the difficulty rises by 2 and show 3 lies between. No other plan gives more than 15.

## Understand The Problem

- The difficulty step between neighbours in your plan must be from `L` to `H`.
- At least `G` shows of the list are skipped between two chosen shows.
- One show alone is always allowed.

> **Note:** Both rules are about the previous chosen show only, so a plan can be described by its last show.

## Coming Up With The Solution

### Example 1: rest of one show

Take `L` = 1, `H` = 1, `G` = 1 and shows (1, 3), (2, 50), (2, 4). Show 2 cannot follow show 1 because no show lies between them. Show 3 can follow show 1 and gives 3 + 4 = 7. The answer is 50.

**Why this example?** It shows that the rest rule blocks a neighbour that would otherwise fit.

### Brute force

For each show, check every earlier show. With 50000 shows this is about 1.25 billion checks.

### Optimal

Let `best[i]` be the most coins of a plan that ends at show `i`. It is `c[i]` plus the largest `best[j]` with `j ≤ i - G - 1` and `d[j]` in `[d[i] - H, d[i] - L]`. Walk from left to right. Before show `i`, put show `i - G - 1` into a max segment tree indexed by sorted difficulty. Then one range maximum gives the answer for `i`.

## Writing The Solution

Read the input, call `maxCoins`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fair-shows-harder-after-rest-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: putting a show into the tree as soon as it is computed, which forgets the rest. Totals need 64 bits.

**Delay the insertion to handle a gap in positions, and let the tree handle the band of values.**
