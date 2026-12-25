## Problem

**What are the `k` highest different marks, highest first, without disturbing the original list?**

```text
Input               Output
6 3                 90 85 72
72 90 85 90 60 85   72 90 85 90 60 85
```

Sorted from high to low and with repeats dropped we have 90, 85, 72, 60, and `limit(3)` keeps the first three.

## Understand The Problem

- "Different" means a mark is shown once however often it occurs.
- The second output line proves your method left the list alone.

> **Note:** `k` may be larger than the number of different marks, or zero.

## Coming Up With The Solution

### Example 1: a top mark shared by two students

Take `k = 2` and marks `50 80 80 70`. Sorting high to low gives 80 80 70 50. `distinct` gives 80 70 50. `limit(2)` gives 80 70. Had `limit` come first, it would keep 80 80, and `distinct` would leave only 80.

**Why this example?** it shows that the order of the steps matters.

### Brute force

Scan the whole list to find the largest mark below the previous one, and repeat this `k` times. With 2000 marks and `k` near 2000 that is about four million looks, fine here, but it is a lot of hand written code.

### Optimal

`sorted` orders the items flowing through the stream, not the list behind it. `distinct` removes items that are equal by `equals`, which for `Integer` means the same number. `limit(k)` lets at most `k` items through and asks for no more. `collect` then builds a new list. `limit(0)` gives an empty list, and a large `k` simply lets everything pass.

## Writing The Solution

Read the input, call `topMarks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: calling `marks.sort(...)`, which reorders the list the caller still needs, or putting `limit` before `distinct`.

**Each step works on what the step before it sends, so their order is part of the answer.**
