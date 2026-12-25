## Problem

**Over all parts of the row, add up how many patterns hold at least one in `k` of the shards.**

```text
Input         Output
6 2           20
4 1 2 1 3 3
```

Pattern 1 is common in 9 parts, pattern 2 in 3, pattern 3 in 6 and pattern 4 in 2. Together that is 20.

## Understand The Problem

- One part can count several patterns: with `k = 2` the part 3 4 has two.
- Count each pair of a part and a pattern once. So every pattern can be handled alone.
- The sum can pass 32 bits.

> **Note:** For one pattern, its shards are worth `k - 1` and all others `-1`. The pattern is common exactly when the part's sum is at least 0.

## Coming Up With The Solution

### Example 1: a short row with k = 3

Take 5 7 7 8 and pattern 5. The values are 2, -1, -1, -1. The parts that start at the first shard have sums 2, 1, 0, -1, so three of them are good. No other part has a 5. Pattern 5 adds 3.

**Why this example?** It shows how far one shard reaches: `k - 1` places.

### Brute force

Try every part. For 100000 shards there are 5 billion.

### Optimal

A pattern with `c` shards has only `c(k - 1)` points to spend. So it can be common only in stretches around its shards with about `2kc` places in all. Over all patterns this is O(nk). Find the stretches with one pass to the right and one to the left: a new shard adds `k - 1` to what is left. Inside a stretch, count for each prefix sum the earlier ones that are not larger. Keep a table of how often each sum came and move with the sum. A step down removes one table entry, a step up adds `k - 1` entries.

## Writing The Solution

Read the input, call `commonKinds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-shard-in-every-k-run]]

The time complexity is O(n·k) and the extra space is O(n·k).

Common mistake: letting each shard reach `k - 1` places alone. Neighbours of the same pattern add up.

**Few shards means short reach; pay for each pattern by its own shards.**
