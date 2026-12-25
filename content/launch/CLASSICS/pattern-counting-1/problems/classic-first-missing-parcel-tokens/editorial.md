## Problem

**Print the k smallest positive numbers that are not in the register.**

```text
Input         Output
5 3           2 4 5
3 -1 1 7 -1
```

The positive entries are 1, 3 and 7. Counting up from 1, the first three numbers not among them are 2, 4 and 5.

## Understand The Problem

- The register is not sorted, and it may hold negatives, zeros and repeats.
- Only positive numbers can be free tokens.
- The answer always has exactly `k` numbers, and it may go far past `n`.

> **Note:** A large entry such as `n+1` is not free, even though it has no place in the first `n`.

## Coming Up With The Solution

### Example 1: a repeat and an entry above n

Take 2, 2, 5, 1 with k = 3. After placing, places 1 and 2 hold 1 and 2, and places 3 and 4 are wrong, so 3 and 4 are free. Past 4, the number 5 is present, so the third one is 6.

**Why this example?** The repeated 2 must not loop for ever, and the 5 must be skipped.

### Brute force

Try each number from 1 upwards and search the whole register for it. With 80000 entries and as many numbers wanted this is billions of steps.

### Optimal

A value `v` from 1 to n has a home, place `v`. Keep swapping the value at place `i` to its home while the home holds something else. Each swap puts one value home, so there are at most n swaps. Now every wrong place is a free number. If more are needed, mark the entries from `n+1` to `n+k` and walk upwards, skipping the marked ones.

## Writing The Solution

Read the input, call `firstMissing`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-first-missing-parcel-t-run]]

The time complexity is O(n + k) and the extra space is O(k).

Common mistake: forgetting the large entries after place n, or swapping two equal values for ever.

**When values and places share a range, let the array be its own table.**
