## Problem

**Count the falls between one level and the next, and find the biggest fall.**

```text
Input               Output
6                   2 30
50 70 40 40 90 85
```

The pairs of neighbours are 50 and 70, 70 and 40, 40 and 40, 40 and 90, 90 and 85. Only the second and the last pair go down, by 30 and by 5.

## Understand The Problem

- `score` is in the order of play.
- A drop compares a level only with the one just before it.
- The output has the count first and the size second.

> **Note:** An equal score is not a drop, and the first level can never be one.

## Coming Up With The Solution

### Example 1: a score that falls twice in a row

Take the scores 80, 60, 55, 70. From 80 to 60 is a fall of 20. From 60 to 55 is a fall of 5. From 55 to 70 the score goes up. So the answer is 2 drops, and the biggest is 20.

**Why this example?** Two falls come one after the other. Each of them is counted on its own, and they are not added into one fall of 25.

### Brute force

List every difference between neighbours, keep the positive ones, then count them and take the largest. It is correct and takes one pass, but it stores a second list.

### Optimal

Keep two variables, `drops` and `best`, both 0. For every level from the second one, compute the earlier score minus the present score. If it is more than 0, add 1 to `drops` and keep the larger of `best` and this difference.

## Writing The Solution

Read the input, call `biggestDrop`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:levels-where-the-score-dropped-run]]

The time complexity is O(n) and the extra space is O(1) besides the input.

Common mistake: comparing with the first score or with the highest score so far. A drop is only between neighbours.

**Start the loop at index 1 when you look back at `i - 1`.**
