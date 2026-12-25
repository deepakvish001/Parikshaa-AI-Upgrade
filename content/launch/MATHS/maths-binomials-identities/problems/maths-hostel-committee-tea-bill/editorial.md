## Problem

**Add `i · C(i, k)` over the days of a range, many times.**

```text
Input   Output
4       35
2 4 2   6
1 3 0   29
3 5 4   5
5 5 5
```

For days 2 to 4 with k = 2 the binomials are 1, 3 and 6, weighted by 2, 3 and 4, giving 35.

## Understand The Problem

- A day costs the number of lists times the number of students present.
- Days with fewer than `k` students cost nothing.
- There are many questions, so each one must be answered without a loop over days.

> **Note:** The hockey stick identity says `C(m, m) + C(m+1, m) + ... + C(N, m) = C(N+1, m+1)`. It follows by applying Pascal's rule again and again.

## Coming Up With The Solution

### Example 1: a short column

With m = 2 the values are C(2,2)=1, C(3,2)=3, C(4,2)=6, C(5,2)=10. Their sum is 20, and `C(6, 3)` is also 20.

**Why this example?** Adding one more term is just one step of Pascal's rule, so the sum stays one binomial.

### Brute force

Loop over the days of each question. With 30000 ranges of 200000 days that is 6 billion steps.

### Optimal

Since `(i − k)·C(i, k) = (k+1)·C(i, k+1)`, we have `i·C(i,k) = (k+1)·C(i,k+1) + k·C(i,k)`. Each part is now a column, so its sum from 0 to N is `C(N+1, k+2)` and `C(N+1, k+1)`. The answer is the value up to R minus the value up to L − 1. Factorials are precomputed once.

## Writing The Solution

Read the input, call `teaBills`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-hostel-committee-tea-bil-run]]

The time complexity is O(N + q), N is the largest day and the extra space is O(N).

Common mistake: subtracting the total up to L instead of up to L − 1, which drops the first day.

**A column of Pascal's triangle adds up to the entry one step down and right.**
