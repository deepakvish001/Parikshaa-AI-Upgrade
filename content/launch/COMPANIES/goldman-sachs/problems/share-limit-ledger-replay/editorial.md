## Problem

**Answer replays of a range of orders under the holding limits, with corrections in between.**

```text
Input         Output
5 4 10        8
6 -9 7 8 -2   7
2 1 5 0       10
2 2 3 4
1 2 -1
2 1 3 0
```

Starting from 0, the orders 6, -9, 7, 8, -2 give 6, 0, 7, 10, 8. The sale of 9 is cut at 0 and the buy of 8 is cut at 10.

## Understand The Problem

- A request of type 2 starts with `x` shares and runs only the orders `l` to `r`.
- Each order is cut on its own, so the sum of the orders is not enough.
- A correction stays for all later requests.

> **Note:** Running the range order by order is correct but too slow.

## Coming Up With The Solution

### Example 1: two cuts in a row

Take L = 5 and the orders 4, 4, -3. From 0 the holding is 4, then 5 (cut), then 2. From 5 it is 5, 5, 2. So both starts end at 2, although the sum of the orders is 5.

**Why this example?** The cut orders make the start matter less, which a plain sum cannot show.

### Brute force

For every replay walk from `l` to `r`. That is up to 100000 steps for each of 20000 requests, about 2 billion. Each step needs the result of the one before it, so even compiled code is too slow.

### Optimal

One order maps `h` to `min(L, max(0, h + v))`. Two such steps in a row are again of the form `min(high, max(low, h + add))`: the adds are summed, and the new `low` and `high` are the left block's `low` and `high` run through the right block. So a segment tree keeps these three numbers for every block. A correction rebuilds the blocks above one leaf. A replay runs `x` through O(log n) blocks from left to right. Block sums need 64 bits.

## Writing The Solution

Read the input, call `replayLedger`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:share-limit-ledger-replay-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: applying the blocks of the right side in the order you meet them. They must run from left to right.

**If every step is a function and functions join into the same shape, a segment tree can store them.**
