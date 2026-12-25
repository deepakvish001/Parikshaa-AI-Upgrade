## Problem

**Find the longest stretch whose gcd is at least its length, and count all such stretches.**

```text
Input       Output
5           3 8
3 6 9 1 8
```

The five single towers are good. So are 3 6, 6 9 and 3 6 9, because 3 divides them all. Stretches with the 1 are bad unless it stands alone.

## Understand The Problem

- The largest usable bundle size is the gcd of the stretch.
- So a stretch is good exactly when gcd ≥ number of towers.
- A single tower is always good.

> **Note:** The count can pass 2 * 10^9, so keep it in 64 bits.

## Coming Up With The Solution

### Example 1: a small tower leaves the window

Take 2 6 6. The stretch 2 6 has gcd 2 and 2 towers: good. Adding the last 6 gives gcd 2 for 3 towers: bad. Drop the 2, and 6 6 has gcd 6: good again.

**Why this example?** The gcd goes up again when a tower leaves, so one running gcd is not enough.

### Brute force

From every start, extend one tower at a time and keep the gcd. With 70000 towers where all stretches are good, this is about 2.4 billion steps.

### Optimal

A smaller stretch inside a good one has a gcd at least as large and fewer towers, so it is good too. Hence for each right end the good left ends form one block, and its start never moves back. To read the gcd of the window quickly, build a sparse table: the gcd of every block of length 1, 2, 4, 8 and so on. Two overlapping blocks cover any window. Move left forward while the gcd is below the length, then add the length to the count.

## Writing The Solution

Read the input, call `sharedGroups`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:towers-sharing-one-controller-run]]

The time complexity is O(n log n · log A) and the extra space is O(n log n).

Common mistake: using the smallest value in place of the gcd, or keeping an old gcd after the left end moves.

**If a property passes to every smaller part, a window that only moves forward counts it.**
