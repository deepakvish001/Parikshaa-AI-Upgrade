## Problem

**For each question, count the trains of line `a` that can be followed by a train of `b` within `w` minutes and then by a train of `c` within `v` minutes.**

```text
Input       Output
3 12 2      1
3 1 5 9     2
2 2 6
2 4 12
1 2 3 1 2
1 2 3 1 6
```

With `v = 2` only the chain 1, 2, 4 works. With `v = 6` the chain 5, 6, 12 works as well, so the answers are 1 and 2.

## Understand The Problem

- The next train of `b` is not always the right one; a later one may be needed.
- A wait may be 0, and both ends of a window count.
- Small lines can be very many, big lines cannot.

> **Note:** Look at the chain from its end: a train of `b` is good or not, whatever `a` is.

## Coming Up With The Solution

### Example 1: widening one bit

Say line `c` has a train at minute 10 and `v = 4`. A row with only bit 10 becomes bits 9 and 10 after a shift by 1, then 7 to 10 after a shift by 2. The width is 4 and must be 5, so the last shift is 1: bits 6 to 10.

**Why this example?** The last shift is cut. A full shift by 4 would allow waits of 7 minutes.

### Brute force

Walking along the three lines costs up to 66000 steps a question, about 1.3 billion steps in all.

### Optimal

Keep each line as a row of `T` bits. Widen the row of `c` by `v`, AND it with `b`, widen by `w`, AND it with `a`, count. Each widening needs at most 8 shifts of 782 words. Store ready rows only for lines with many trains; there are few of them. Build the others when a question needs them.

## Writing The Solution

Read the input, call `cleaningStarts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cleaning-team-three-trains-in-run]]

The time complexity is O(sum of s + q · (T / 64) · log w) and the extra space is O(sum of s + √(sum of s) · T / 64).

Common mistake: taking the first train of line `b` and never looking at the next ones.

**One shift and one OR move every train at the same time.**
