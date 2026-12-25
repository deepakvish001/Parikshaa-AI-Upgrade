## Problem

**Give the farms, in order, to the godowns so that carting plus fines is smallest.**

```text
Input   Output
3 2     17
1 5
2 4
8 3
2 6
9 10
```

Farms 1 and 2 go to godown 1, which is then 3 quintals over its room. Farm 3 goes to godown 2. The total is 5 plus 9 plus 3, so 17.

## Understand The Problem

- A godown takes one run of farms, and the runs follow the godown order.
- A run may be empty, so a badly placed godown can be skipped.
- The fine is the square of the quintals above the room.

> **Note:** Farms cannot be split between two godowns.

## Coming Up With The Solution

### Example 1: one crowded godown

Take farms at km 0 and 3 with 4 quintals each. One godown is at km 0 with room 4, another at km 3 with room 4. Sending each farm to its own godown costs nothing. Sending both to the first costs 12 for carting and 16 as fine.

**Why this example?** It shows how the fine pushes grain further away.

### Brute force

For each godown and each prefix, try every earlier prefix. With 20 godowns and 3000 farms this is about 90 million steps.

### Optimal

Let `dp[j]` be the best cost of the first `j` farms. For one godown, the new value is the best over `p` of `dp[p]`, plus carting of farms `p+1` to `j`, plus the fine of their total. Carting is a prefix difference, so it does not affect which `p` wins more as `j` changes. The fine is a convex function of the run's total. When `j` grows, a later start gains more than an earlier one, so the best `p` never moves left. Solve the middle `j`, then split the range of `p`.

## Writing The Solution

Read the input, call `leastCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:grain-trucks-to-crowded-godown-run]]

The time complexity is O(m · n log n) and the extra space is O(n).

Common mistake: Forbidding empty runs, or squaring the excess in a 32-bit number.

**A convex charge on a block's total makes the best split point move one way.**
