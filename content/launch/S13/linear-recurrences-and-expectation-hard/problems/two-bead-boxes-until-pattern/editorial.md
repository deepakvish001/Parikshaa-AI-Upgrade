## Problem

**Find the expected number of beads until the pattern appears, when the beads come from two boxes in turns.**

```text
Input   Output
3 2     748683276
1 2 1
1 1
1 2
```

The end comes at box A with probability 3/4 and is worth 8 coins there, 21 at box B. The mean is 45/4.

## Understand The Problem

- The pattern may start at either box, so each place of the pattern has two possible probabilities.
- The weights are positive, so every colour can come from both boxes.
- The answer is a fraction, printed modulo the prime.

> **Note:** The number of players is the number of beads, because one player joins before every bead.

## Coming Up With The Solution

### Example 1: the pattern 1 1, with probabilities 1/2 in box A and 1/4 in box B

If the last bead is from A, its player holds 2 and the player before him, who started at B, holds 4 · 2 = 8. If it is from B, they hold 4 and 8. With x = P(last from A): players from A minus players from B are 2x + 8(1 - x) - 8x - 4(1 - x) = 4 - 10x, and this must be x. So x = 4/11, and E = 10x + 12(1 - x) = 124/11.

**Why this example?** Both groups hold money for both ends, so the split is really needed.

### Brute force

One unknown for each matched length and box gives 2n equations. Gauss elimination needs n³ steps.

### Optimal

Compute the growth of 1 coin along the pattern for both starting boxes. Walk over all borders of the pattern: these players still hold money at the stop. Sum it by last box and starting box. Every group is fair, so its expected size equals its expected money. The sizes differ by 1 exactly when the last box is A. Solve for x, then add both groups.

## Writing The Solution

Read the input, call `expectedBeads`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-bead-boxes-until-pattern-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: taking x = 1/2. The end is more likely at the box that fits the last bead better.

**When the end has several forms, split the fair players until there are enough equations.**
