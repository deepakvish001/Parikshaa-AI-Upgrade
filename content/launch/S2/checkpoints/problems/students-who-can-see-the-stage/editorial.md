## Problem

**Count the students whose height, with the step, beats every height in front.**

```text
Input         Output
6 2 3         4
5 4 7 7 5 8
```

The last 2 students get 3 units more, so the line is 5, 4, 7, 7, 8, 11. The heights 5, 7, 8 and 11 are new records. The second 7 only equals the record, so it does not count.

## Understand The Problem

- `h` starts at the student nearest to the stage.
- The last `p` students are the ones at places `n - p + 1` to `n`.
- `s` is added before any comparison.

> **Note:** The step also makes the students on it block more of the view behind them.

## Coming Up With The Solution

### Example 1: a short line with a step for one student

Take heights 6, 9, 5, 8 with `p = 1` and `s = 2`. The last student becomes 10. Student 1 counts and the record is 6. Student 2 counts and the record is 9. Student 3 has 5 and does not count. Student 4 has 10 and counts. The answer is 3.

**Why this example?** Without the step the last student would not see, and student 3 shows that the record is kept, not the last height.

### Brute force

For every student, compare with all the students in front. For 100000 students this is about five thousand million comparisons.

### Optimal

Keep `tallest`, the largest height seen so far, starting at 0. At each place add `s` if the index is at least `n - p`. If the new height is greater than `tallest`, count the student and store that height in `tallest`.

## Writing The Solution

Read the input, call `seeStage`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:students-who-can-see-the-stage-run]]

The time complexity is O(n) and the extra space is O(1) besides the input.

Common mistake: comparing only with the student just ahead, or counting an equal height.

**One variable for the record replaces a whole inner loop.**
