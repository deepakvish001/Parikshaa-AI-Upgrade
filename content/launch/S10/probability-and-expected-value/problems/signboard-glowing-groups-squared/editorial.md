## Problem

**Find the expected value of the square of the number of glowing groups.**

```text
Input   Output
2       249561089
50 50
1 2
```

Two bulbs of chance one half give no group with chance 1/4 and one group otherwise, so the expected square is 3/4.

## Understand The Problem

- Bulbs glow independently.
- A wire joins two groups only if both its bulbs glow.
- The square cannot be found from the average alone.

> **Note:** In a tree, the number of groups is glowing bulbs minus wires with both ends glowing.

## Coming Up With The Solution

### Example 1: a line of three half bulbs

Three bulbs in a line, each 1/2. The 8 cases have 0, 1, 1, 1, 1, 2, 1, 1 groups. The squares add to 10, so the answer is 10/8.

**Why this example?** Only the case with a dark middle and two glowing ends gives 2 groups, and it weighs 4 in the square.

### Brute force

Try all 2^n sets of glowing bulbs. For 50000 bulbs this is impossible.

### Optimal

For each subtree and each state of its root keep three sums over cases: chance W, chance times X (S), chance times X² (Q). A child is independent of what is already joined. With X = X1 + X2 the new sums are W1·W2, S1·W2 + W1·S2 and Q1·W2 + 2·S1·S2 + W1·Q2. When the parent glows, first change the glowing child to X - 1.

## Writing The Solution

Read the input, call `expectedBill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:signboard-glowing-groups-squar-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: squaring the expected number of groups.

**For a second moment, carry count, sum and sum of squares, and merge them.**
