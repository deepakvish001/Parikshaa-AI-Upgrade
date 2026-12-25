## Problem

**For each query, count the positions whose deletion turns the original piece into the copy.**

```text
Input       Output
9 3         2
newssnews   1
1 6 4       1
1 2 1
3 8 1
```

In query 1 the common start of `newss` and `news` has 4 letters and the common end has 1. So 4 + 1 - 4 + 1 = 2 positions work.

## Understand The Problem

- The original has `m + 1` letters, the copy has `m`.
- Positions that give the same text are still counted separately.
- All pieces come from one page, so one table of prefix hashes serves every query.

> **Note:** Delete position `i`. The letters before `i` must equal the start of the copy, and the letters after `i` must equal its end.

## Coming Up With The Solution

### Example 1: a repeated letter in the middle

Take the original `abbbc` and the copy `abbc`. The common start is `abb`, so p = 3. The common end is `bbc`, so t = 3. With m = 4 the answer is 3 + 3 - 4 + 1 = 3: the three letters `b`.

**Why this example?** One run of equal letters gives several good positions, and they form one unbroken range.

### Brute force

Delete each position and compare. One query costs about m squared steps, and m can be 100000.

### Optimal

Position `i`, counted from 0, works when `i ≤ p` and `i ≥ m - t`. So the answer is the size of that range, `max(0, p + t - m + 1)`. A hash compares two blocks in one step. If blocks of length k are equal then all shorter starts are equal too, so binary search finds `p`, and the same for `t`. Use a large prime modulus and a random base.

## Writing The Solution

Read the input, call `missedLetter`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:typist-one-missed-letter-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: a hash that simply overflows 64 bits. Thue-Morse text breaks it for every base.

**One deletion splits a comparison into a common start and a common end.**
