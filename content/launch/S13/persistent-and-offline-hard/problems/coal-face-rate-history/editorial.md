## Problem

**Add up the rates of the sections `l..r` over the hours `a..b`, while commands keep replacing rates.**

```text
Input     Output
6 4 3     53
2 5 3     10
4 6 1     7
1 2 5
3 4 2
1 6 1 4
3 5 2 3
4 4 1 4
```

Question 2 looks at the sections 3 to 5 in the hours 2 and 3. Their rates are 3, 1, 1 in both hours, so the answer is 10.

## Understand The Problem

- Command `i` counts from hour `i` on, that hour included.
- A command replaces the rate; it does not add to it.
- An answer can be 2.5 · 10^12, so use 64-bit numbers.

> **Note:** The questions come after the work, so we may answer them in any order.

## Coming Up With The Solution

### Example 1: one section with two rates

A section gets rate 6 at hour 2 and rate 1 at hour 5. After hour 2 its coal up to hour `T` is `6T - 6`. At hour 5 the change is -5, so we add `-5T + 20` and get `T + 14`. Up to hour 7 this is 21 = 6 + 6 + 6 + 1 + 1 + 1.

**Why this example?** One change is one addition to a line `A · T + C`, however long the rate stays.

### Brute force

Repaint the sections and add up the ranges in each hour. That needs far more than 10^12 steps.

### Optimal

Keep the face as pieces of equal rate. A command cuts at most two pieces and then removes the pieces inside it. Each removed piece was made once, so all commands together remove only `O(t)` pieces. For a piece with change `d` at hour `i`, add `d` to `A` and `-d · (i - 1)` to `C` on its range. Fenwick trees with range addition do this. Split a question into the total up to `b` minus the total up to `a - 1`, and read each half when the sweep is at that hour.

## Writing The Solution

Read the input, call `coalDug`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:coal-face-rate-history-run]]

The time complexity is O((t + q) log n) and the extra space is O(n + t + q).

Common mistake: painting the last piece whole when the command ends inside it.

**Replace "during all these hours" by a line in time, and change the line only when something changes.**
