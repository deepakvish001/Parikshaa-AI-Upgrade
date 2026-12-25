## Problem

**For every start village, find the expected time until the goat first stands on a hut.**

```text
Input     Output
3 1       4.000000000 3.000000000 0.000000000
3
1 2 1 1
2 3 1 1
```

With equal widths on a line, the end village must go to the middle, and the middle goes to the hut half the time.

## Understand The Problem

- A trail is picked in proportion to its width, separately in each village.
- The goat may walk back and forth, so the walk has no largest length.
- A village with a hut has answer 0.

> **Note:** One equation per village gives n equations. The tree shape lets them be solved without a table.

## Coming Up With The Solution

### Example 1: a line of four

Take the line 1, 2, 3, 4 with all lengths and widths 1 and the hut at 4. E1 = 1 + E2, so village 2 gives E2 = 1 + (E1 + E3) / 2 = 3 + E3. Then E3 = 1 + (E2 + 0) / 2 gives E3 = 5, E2 = 8 and E1 = 9.

**Why this example?** Each step uses one fact: a village is a line in its parent's answer.

### Brute force

Gaussian elimination takes n³ steps. Averaging again and again needs millions of rounds on a long route.

### Optimal

For a leaf, E is a line in the parent's E. If every child is such a line, put them into the parent's equation and it is a line again. Let S be the width of the trail up plus the sum of width times (1 − b) over the children. Then a is the collected minutes over S, b is the width up over S, and 1 − b is the children's sum over S. No subtraction appears, so rounding stays small. The root has no parent, so E = a. Fill the rest downwards.

## Writing The Solution

Read the input, call `wanderTimes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:goat-wanders-to-hut-from-anywh-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: forgetting the minutes on the trail to the parent, or computing 1 − b by subtraction.

**On a tree, every equation can be written through the parent only.**
