## Problem

**For each row tell how strongly it pulls its own prediction, and how far the line misses it when the row is left out.**

```text
Input     Output
1         0.833333333 0.333333333 0.833333333
3 1       -12.000000000 6.000000000 -12.000000000
-1 10.0
0 16.0
1 10.0
```

The full line is flat at 12, with leftovers -2, 4 and -2. The pulls are 5/6, 1/3 and 5/6, and dividing by one minus them gives -12, 6 and -12.

## Understand The Problem

- The pull depends on the features only, never on the rents.
- All pulls of a case add up to `d + 1`.
- A pull of 1 means that the line passes through that row whatever its rent is.

> **Note:** A small leftover together with a big pull is a warning. The row looks well explained only because it wrote the explanation itself.

## Coming Up With The Solution

### Example 1: five flats and an average

With no feature at all the prediction is the average. For rents 10, 20, 30, 40, 50 the pull of each row is 1/5. The leftover of the last is 50 - 30 = 20, and 20 / (1 - 1/5) = 25. Without it the average is 25, and 50 - 25 = 25 too.

**Why this example?** The average is the simplest fit, and both ways can be checked in the head.

### Brute force

Fit again without each row. For 12,000 rows that is 12,000 fits over 12,000 rows each, about 144 million rows to read, many times the limit.

### Optimal

Add the ones column and take a thin QR. The sum of squares of each row of `Q` is its pull. The leftover is the rent minus `Q` times (`Q` turned, times the rents). Divide each leftover by one minus its pull, except where the pull is 1.

## Writing The Solution

Read the input, call `pull_and_miss`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * d^2) and the extra space is O(n * d).

Common mistake: Building the whole `n` by `n` matrix only to read its diagonal. For 12,000 rows it needs more than a gigabyte.

**One fit already knows every leave-one-out error; the pull is the key that opens it.**
