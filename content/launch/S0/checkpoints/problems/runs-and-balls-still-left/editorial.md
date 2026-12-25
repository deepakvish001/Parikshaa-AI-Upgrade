## Problem

**Find the runs still needed and the balls still left in a chase.**

```text
Input           Output
160 115 20 90   Runs needed: 45
                Balls left: 30
```

The target is 160 and the team has 115, so 45 runs are needed. 20 overs are 120 balls, 90 are bowled, so 30 are left.

## Understand The Problem

- The first two numbers are the target and the runs already made.
- The third is the number of overs in the match.
- The fourth is the number of balls bowled, not overs.

> **Note:** The score is always below the target, so at least one run is needed.

## Coming Up With The Solution

### Example 1: a short match

Say the input is `40 25 4 20`. The team needs 40 minus 25, which is 15 runs. Four overs are 24 balls. After 20 balls, 4 are left.

**Why this example?** The overs and the balls are different units, and the example shows the change from one to the other.

### Brute force

Count one by one from the score up to the target, and take away one ball for each ball bowled. The numbers are small, so this works, but two subtractions are clearer.

### Optimal

Both answers are a whole amount minus the used part. For runs it is `target - scored`. For balls, first change overs to balls with `overs * 6`, then subtract `bowled`. Keep each result in its own variable and print each with its label on a separate line.

## Writing The Solution

The input is already read for you. Write the rest in place of the comment.

[[code-tabs]]

## Testing / Reflection

[[visual:runs-and-balls-still-left-run]]

The time complexity is O(1) and the extra space is O(1).

Common mistake: subtracting the balls bowled from the overs. Overs and balls are not the same unit.

**Bring both values to the same unit before subtracting.**
