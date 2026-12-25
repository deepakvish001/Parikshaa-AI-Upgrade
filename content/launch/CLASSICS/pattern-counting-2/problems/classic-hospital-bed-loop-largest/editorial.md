## Problem

**In a permutation of `0..n-1`, find the size of the largest loop `i → a[i]`.**

```text
Input         Output
6             3
2 5 4 1 0 3
```

Bed 0 leads to 2, then 4, then back to 0. Bed 1 leads to 5, then 3, then back to 1. Both loops have size 3.

## Understand The Problem

- `a[i]` is the next bed after bed `i`.
- All `a[i]` differ, so every bed has exactly one bed before it.
- Therefore each walk returns to its start, and no two loops share a bed.

> **Note:** Because loops never share beds, one visit to each bed is enough for the whole answer.

## Coming Up With The Solution

### Example 1: a fixed bed and two loops

Take `a = [3, 1, 4, 0, 5, 2]`. From bed 0 we visit 0 and 3, size 2. Bed 1 points to itself, size 1. From bed 2 we visit 2, 4 and 5, size 3. Beds 3, 4 and 5 are marked already. The answer is 3.

**Why this example?** The largest loop is found late, and it does not contain bed 0.

### Brute force

Start at every bed and walk until you return. If all 100000 beds form one loop, that is 10 billion steps, far too slow.

### Optimal

Keep a mark for each bed. For each start, follow `a` while the current bed is unmarked, mark it and count. A marked start gives a count of 0, so it costs almost nothing. Keep the largest count. Each bed is marked exactly once, so the total work is linear.

## Writing The Solution

Read the input, call `largestLoop`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-hospital-bed-loop-larg-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: Checking only the loop of bed 0, or keeping the last loop size instead of the largest.

**A permutation is a set of separate loops; walk each loop once.**
