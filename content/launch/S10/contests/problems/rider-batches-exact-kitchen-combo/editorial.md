## Problem

**Cut the orders into batches of at most `L` so that combo money minus rider costs is largest.**

```text
Input        Output
5 2 3 10 3   4
1 2 1 2 3
```

The batch (1,2,1) holds kitchen 1 exactly twice. No cut can give two combos with batches of 3, so 10 minus two rider costs is best.

## Understand The Problem

- A kitchen counts in a batch only with exactly `k` orders there.
- All orders must be in some batch, even if it loses money.
- A batch is at most `L` long.

> **Note:** The score of a batch can go down when it grows, so no greedy rule about longer batches holds.

## Coming Up With The Solution

### Example 1: growing a batch loses the combo

Take kitchen 7 three times with `k = 2`, `R = 10` and no cost. One batch of 3 earns nothing. Cutting it as 2 and 1 earns 10.

**Why this example?** The extra order removes the bonus, which is why the update has a subtraction.

### Brute force

For every end, grow the last batch leftwards up to `L` orders and count. With `L` near `n` that is about 3 billion steps.

### Optimal

Let `best[i]` be the answer for the first `i` orders. Keep in a segment tree, for each cut `j`, the value `best[j] + R * combos(j+1..i)`. A new order of a kitchen changes only that kitchen. Cuts between its `(k+1)`-th and `k`-th latest orders now hold exactly `k`, so add `R`. Cuts in the next earlier range held exactly `k` and now hold `k+1`, so subtract `R`. Then `best[i]` is the maximum over the last `L` cuts, minus `F`.

## Writing The Solution

Read the input, call `bestProfit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rider-batches-exact-kitchen-co-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: forgetting to remove the bonus when a kitchen goes past `k`.

**When one new item changes a score only on a few ranges of start points, a range-add and range-max tree does the DP.**
