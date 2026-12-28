## Problem

**For each `k`, count the plants that the other plants name wrongly, and choose the `k` with the fewest.**

```text
Input     Output
1         1 0.200000
5 1 2 3   1 1 3
1 0
2 0
4 1
9 1
11 1
```

`k = 1` and `k = 2` make one error each, `k = 3` makes three, so the smallest good `k` is 1 with the share 1/5.

## Understand The Problem

- The plant that is tested never votes.
- There are three ties, and each has its own rule.
- `K` may be as large as `n - 1`; then all the others vote.

> **Note:** The error of the chosen `k` is a little too friendly, because the same plants chose it. A fair figure needs plants that took no part.

## Coming Up With The Solution

### Example 1: three votes for one plant

The neighbours of a plant of kind 1 are, in order, of kinds 0, 1, 1. The running votes are (1, 0), (1, 1), (1, 2). The guesses for `k` = 1, 2, 3 are 0, 0, 1, so it is an error for the first two and right for the third.

**Why this example?** One order gives the answer for every `k`, and the vote tie at `k = 2` shows its rule.

### Brute force

Counting again for every `k` costs about n·n·K steps: 3 billion for 1500 plants, without the sorting.

### Optimal

One matrix product gives the squared distances. Put a value above the maximum on the diagonal and use a stable sort, so that equal distances keep the row order. One-hot votes with shape `(n, K, C)` and a running sum along `K` hold all vote tables. `argmax` takes the first largest value, which is the smallest kind.

## Writing The Solution

Read the input, call `best_crowd`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2 log n + n K C) and the extra space is O(n K C).

Common mistake: Dropping the first place of each order. With twins the first place may be the other plant, and then the tested one votes on itself.

**Order once, then let every new neighbour add a single vote.**
