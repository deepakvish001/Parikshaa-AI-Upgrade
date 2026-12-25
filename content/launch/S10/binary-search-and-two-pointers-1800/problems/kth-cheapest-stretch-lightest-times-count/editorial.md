## Problem

**Find the k-th smallest of the charges of all jobs.**

```text
Input   Output
3 4     12
9 6 8
```

In `9 6 8` the charges in order are 6, 8, 9, 12, 12, 18. Three jobs cost at most 9 and five cost at most 12, so the fourth is 12.

## Understand The Problem

- A charge is the number of sacks times the smallest weight among them.
- Every stretch counts, even if two have the same charge.
- The answer is the smallest `x` with at least `k` jobs costing `x` or less.

> **Note:** Adding a light sack can make a longer job cheaper. So the two-pointer count is wrong here.

## Coming Up With The Solution

### Example 1: a light sack in the middle

Take `4 1 4`. The job `4` costs 4, but `4 1` costs 2 and `4 1 4` costs 3. So the price goes down and up again.

**Why this example?** It shows why a window cannot simply shrink.

### Brute force

List all charges and sort them. With 40000 sacks there are 800 million jobs.

### Optimal

Give every job to one of its lightest sacks, using a stack: strictly lighter on one side, not heavier on the other. Sack `i` then has `a` possible starts and `b` possible ends. Its job of length `L` costs `w[i]·L`, so with `x` it needs `L ≤ m = x / w[i]`. The number of start and end pairs with length at most `m` is `T(m) − T(m−a) − T(m−b)`, where `T(m) = m(m+1)/2`, after capping `m` at `a + b − 1`. Binary search `x`.

## Writing The Solution

Read the input, call `kthCharge`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kth-cheapest-stretch-lightest-run]]

The time complexity is O(n log(n · M)), M is the largest weight and the extra space is O(n).

Common mistake: counting a job twice when two sacks share the minimum.

**Count by the minimum when the value does not grow with the length.**
