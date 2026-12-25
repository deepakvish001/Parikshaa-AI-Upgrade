## Problem

**Add the minimum of every stretch whose length is between lo and hi.**

```text
Input     Output
4 2 3     6
3 1 4 2
```

There are three stretches of 2 machines and two of 3. Their minimums are 1, 1, 2, 1, 1, so the sum is 6.

## Understand The Problem

- A stretch is a run of neighbouring machines.
- Only lengths from `lo` to `hi` count.
- The sum needs 64 bits.

> **Note:** Count how often each machine is the minimum, instead of finding the minimum of each stretch.

## Coming Up With The Solution

### Example 1: one slow machine with 2 start choices and 3 end choices, lengths at most 3

Take a extra machines on the left (0 or 1) and b on the right (0, 1 or 2). The length is a + b + 1. Of the 6 pairs, only a = 1, b = 2 gives length 4. So 5 stretches count.

**Why this example?** It shows that cutting each side on its own is not enough: the two sides limit each other.

### Brute force

Extend every start one machine at a time. With 100000 machines that is about 5 billion stretches.

### Optimal

A rising stack finds for each machine the L possible starts and R possible ends for which it is the slowest; equal speeds stop one side only. We need pairs a < L, b < R with a + b < k. Without limits on a and b there are T(k) pairs, where T(m) = m(m+1)/2, or 0 if m is not positive. Remove T(k-L) with a too big, remove T(k-R) with b too big, and add back T(k-L-R). Use this for hi, subtract it for lo - 1.

## Writing The Solution

Read the input, call `totalSpeed`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:slowest-machine-runs-between-l-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using L times R, or clipping L and R to hi separately.

**Contribution means: for each element, count the stretches it decides.**
