## Problem

**Count the unlock patterns with `m` to `n` dots, for many questions.**

```text
Input   Output
1       9
1 1
```

A pattern of length 1 is a single dot with no line, so the rule cannot stop it. There are 9 dots, so the answer is 9.

## Understand The Problem

- The order of the dots matters: `1 → 2` and `2 → 1` are two patterns.
- A dot is used at most once.
- A line passes over a dot only when both the row numbers and the column numbers of its ends add up to even numbers.

> **Note:** There are only 9 dots, so a full search is small. The trap is doing it again for every question.

## Coming Up With The Solution

### Example 1: a jump that becomes legal

Start at dot 4. The line to 6 passes over 5, which is unused, so it is refused. Go 4 to 5 instead, then 5 to 1. Now 6 is reachable from 1, because `1 → 6` passes over nothing, and later lines over 5 are fine.

**Why this example?** It shows that the same line can be refused early and accepted later, so the check needs the set of used dots.

### Brute force

Make every ordering of every group of dots and test each line. That is about a million orderings, and doing it for each of 10000 questions is hopeless.

### Optimal

Keep the used dots as a 9 bit number. The dot between two ends is `(a + b) / 2` when both sums of coordinates are even, and the move is legal only if that bit is set. Turning or mirroring the grid keeps a pattern legal, so all four corners give equal counts, and so do all four edges. Search from dot 1, 2 and 5 only, weigh them 4, 4 and 1, and store the count of each length. Each question is then a sum of at most 9 numbers.

## Writing The Solution

Read the input, call `countPatterns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-reading-room-tablet-do-run]]

The time complexity is O(9! + t · 9) and the extra space is O(9).

Common mistake: Forbidding every jump. A jump over a dot that is already used is legal and adds many patterns.

**When the board is symmetric, search one start of each kind and multiply.**
