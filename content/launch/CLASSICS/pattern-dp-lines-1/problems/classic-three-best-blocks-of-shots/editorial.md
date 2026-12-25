## Problem

**Choose three separate blocks of exactly k shots with the largest total, and report their first shots.**

```text
Input                 Output
10 2                  1 5 8
4 5 1 2 9 8 1 7 7 2
```

The clip totals are 9, 17 and 14 for the starts 1, 5 and 8. Any other three separate clips add up to less than 40.

## Understand The Problem

- A clip is exactly `k` shots in a row, and clips may touch but not share a shot.
- The answer is three starting numbers, counted from 1.
- On equal totals the earliest first number wins, then the second, then the third.

> **Note:** Once every clip total is known, the shots no longer matter. You are choosing three positions that are at least k apart.

## Coming Up With The Solution

### Example 1: a middle that decides

Take scores 2, 7, 3, 6, 1 with k = 1. Fix the middle at the third shot. The best on its left is 7 and the best on its right is 6, total 16. Fix the middle at the fourth shot: left is 7, right is 1, total 14. The first choice wins.

**Why this example?** With clips of one shot you can see directly what left and right bring to a middle clip.

### Brute force

Try every three starts that do not overlap. With 100000 shots that is about 10^14 choices, far too slow.

### Optimal

Build each clip total with a running sum. For every place store the best start at or before it, changing only on a strictly larger total. Store the best start at or after it, scanning backwards and changing on an equal total too, so the leftmost wins. Then for every middle start look up both sides in one step, and replace the answer only on a strictly larger total.

## Writing The Solution

Read the input, call `bestThreeBlocks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-three-best-blocks-of-s-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: picking the single best clip first. It can block two clips that together are worth more.

**Fix the middle and the two sides become independent questions.**
