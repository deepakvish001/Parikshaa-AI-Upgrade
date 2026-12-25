## Problem

**Which word and which equal sized group does every patient get?**

```text
Input        Output
1            short:1 medium:1 medium:2 long:2
4 10 30 2
5 15 25 35
```

In sample 1 the limits are 10 and 30, so the words are short, medium, medium, long. With two groups of two, the waits 5 and 15 are group 1.

## Understand The Problem

- The word depends only on the patient's own wait and the limits.
- The group depends on the place in the sorted line.
- A wait equal to a limit belongs to the upper word.

> **Note:** Equal waits may land in different groups.

## Coming Up With The Solution

### Example 1: ties at a limit

Take a = 6, b = 8, k = 2 and the waits 6, 8, 6, 6. The words are medium, long, medium, medium. The line is the three 6s in list order and then 8, so the groups are 1, 2, 1, 2.

**Why this example?** It tests a wait on each limit and splits equal waits across two groups.

### Brute force

Sort the positions by wait and hand out group numbers in blocks of n/k. It is correct, and pandas can do the same in two calls.

### Optimal

For words use cut with the bins 0, a, b and infinity and right=False, so each bin keeps its left end. For groups take rank with method='first', which gives 1 to n with no ties, and qcut the ranks into k parts.

## Writing The Solution

Read the input, call `label_waits`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) per case and the extra space is O(n).

Common mistake: Calling qcut directly on the waits fails when many are equal, and cut with k bins gives equal widths, not equal groups.

**cut is for known limits, qcut is for equal shares.**
