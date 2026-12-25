## Problem

**Find the highest score below the winning score and count its students.**

```text
Input               Output
6                   75 2
75 90 60 90 75 40
```

The scores are 75, 90, 60, 90, 75 and 40. The winning score is 90. Without the 90s we have 75, 60, 75 and 40, so the runner-up score is 75 and it appears twice.

## Understand The Problem

- Scores can repeat.
- The runner-up must be strictly lower than the winner.
- -1 and 0 mean that no such score exists.

> **Note:** A second winner is not a runner-up.

## Coming Up With The Solution

### Example 1: the winner arrives late

Take the scores 4, 6, 6, 9. After 4 the highest is 4 and there is no second. At 6 the old 4 moves to second. The next 6 only adds to the highest. At 9, the 6 moves to second with its count of 2. The answer is 6 and 2.

**Why this example?** The count must travel down together with the score.

### Brute force

Take the different scores, sort them, pick the second from the end and count it. It is correct and short, but it sorts everything to find one value.

### Optimal

Keep `top` and its count, and `second` and its count. A score above `top` moves the old pair down. A score equal to `top` adds to the top count. A score between them becomes the new second, and a score equal to `second` adds to its count.

## Writing The Solution

Read the input, call `runnerUp`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:runner-up-score-in-quiz-run]]

The time complexity is O(n) and the extra space is O(1) besides the input.

Common mistake: letting a repeated winning score become the runner-up, or forgetting to move the old winner down.

**When the best changes, the old best becomes the next best.**
