## Problem

**Add up, over all reels, the product of the speeds that were personal bests.**

```text
Input   Output
3       36
2 5 2
```

Only the pair 2 then 5 and the full reel have two bests, each worth 10. The other reels have one best.

## Understand The Problem

- Reels are choices of rounds, so there are `2^n − 1` of them.
- Only a strictly higher speed multiplies the points.
- The sum is huge, so it is taken modulo a prime.

> **Note:** Adding a round to a reel only needs the reel's highest speed. Its other rounds do not matter.

## Coming Up With The Solution

### Example 1: a fourth round in the middle

Suppose the entries are `f[2] = 4` and `f[6] = 30`, and the new round is 4. Reels with best 6 can take it or not, so `f[6]` becomes 60. A reel with best 2 can take it as a new best: 4 times 4 is 16. The round alone gives 4. So `f[4] = 20`, and `f[2]` stays 4.

**Why this example?** It shows all three groups: below, equal and above the new speed.

### Brute force

Build all reels. At 60000 rounds there are far more reels than can ever be listed.

### Optimal

Let `f[m]` be the total points of the reels with highest speed `m`. A new round `x` changes three groups. Entries below `x` stay, because those reels moved to `x` if they took it. Entries above `x` double, because taking `x` changes nothing. `f[x]` doubles for the same reason, and also gets `x` times (1 plus the sum below `x`). A segment tree over sorted speeds does the sum below and the doubling above, both in O(log n).

## Writing The Solution

Read the input, call `totalPoints`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:typing-reels-product-of-person-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: forgetting that the old reels without the new round are still counted.

**Keep a sum per state, not the reels, and let ranges of states change together.**
