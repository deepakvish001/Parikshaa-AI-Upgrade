## Problem

**Print at most n presses of a k-wide block that produce the string s, or -1.**

```text
Input   Output
5 2     4
rrggg   4 g
        3 g
        2 g
        1 r
```

The squares after the first two letters are pressed from right to left, and squares 1 and 2 are pressed last so that they stay red.

## Understand The Problem

- A press paints exactly `k` neighbouring squares with one letter.
- Later presses hide earlier ones, so only the last press on a square counts.
- Any list of at most `n` presses is fine.

> **Note:** The last press is never covered, so s must contain k equal letters in a row.

## Coming Up With The Solution

### Example 1: a run in the middle

Take `abccd` with `k = 2`. The run `cc` sits at squares 3 and 4. Press square 1 with `a` (it paints 1 and 2), then square 2 with `b` (2 and 3). After the run, press squares 4 and 5 with `d`. Last, press squares 3 and 4 with `c`. The banner is `abccd`.

**Why this example?** Both sides of the run need their own direction, and the run comes last.

### Brute force

Think backwards and remove any block whose remaining squares share one colour. It is correct, but scanning all positions after each removal takes about n^2 · k steps.

### Optimal

A run of k equal letters is necessary. It is also enough. For each square i before the run, from left to right, press at i with s[i]: the next press fixes what lies to the right. For each square after the run, from right to left, press a block ending there. Finally press the run itself. That is n − k + 1 presses.

## Writing The Solution

Read the input, call `pressPlan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:toran-wide-block-print-stamp-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: asking every group of equal letters to be at least k long. Later presses can leave a colour only one square.

**When new paint hides old paint, plan from the last move back to the first.**
