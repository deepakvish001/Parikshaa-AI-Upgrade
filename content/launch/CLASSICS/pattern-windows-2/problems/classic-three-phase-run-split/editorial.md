## Problem

**Count the ways to cut the overs into three blocks whose run totals never fall.**

```text
Input         Output
6             3
1 5 3 5 4 5
```

For runs 1 5 3 5 4 5 the three good cuts give the totals 1, 5, 17, then 1, 8, 14, then 6, 8, 9.

## Understand The Problem

- All three blocks have at least one over.
- Equal totals are allowed.
- The answer can reach about 5 billion, so use a 64-bit number.

> **Note:** Runs are never negative, so prefix totals never fall. This is what makes the good places one unbroken range.

## Coming Up With The Solution

### Example 1: a quiet start

Take 0 0 2 2. The cuts after overs 1 and 2 give 0, 0, 4. The cuts after 1 and 3 give 0, 2, 2. The cuts after 2 and 3 give 0, 2, 2. All three are good, so the answer is 3.

**Why this example?** Zeros make many ties and show that an empty block must still never be counted.

### Brute force

Try every pair of cut places. With 100000 overs that is about 5 billion pairs.

### Optimal

Let `p[k]` be the runs of the first k overs. Fix the opening as the first i overs. A middle that ends after j overs needs `p[j] >= 2 * p[i]`, and a finish not smaller than it needs `2 * p[j] <= p[n] + p[i]`. The first condition is true from some j onward and the second is true up to some j, so the good j form a range. When i grows, `p[i]` does not fall, so both ends only move right. Keep `lo` and `hi` as pointers, with `lo` at least `i + 1` and `hi` at most `n`, and add `hi - lo`.

## Writing The Solution

Read the input, call `countCuts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-three-phase-run-split-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: forgetting that lo must be after i. With zeros at the start this counts an empty middle.

**Fix one cut and count the range for the other.**
