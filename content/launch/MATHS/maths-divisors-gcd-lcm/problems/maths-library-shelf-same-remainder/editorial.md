## Problem

**For each stretch of books, find the biggest d that gives all its codes the same remainder.**

```text
Input           Output
5 4             6
5 11 17 41 44   6
1 3             3
1 4             0
3 5
2 2
```

Codes 5, 11 and 17 differ by 6 and 6, so d = 6. With 17, 41 and 44 the differences are 24 and 3, so d = 3.

## Understand The Problem

- A question covers the books from position `l` to `r`.
- A divisor d works when every code leaves the same remainder.
- The answer is 0 when every d works.

> **Note:** The codes may go up or down, so use the size of a difference.

## Coming Up With The Solution

### Example 1: one odd book at the end

Take codes 10, 20, 30 and 45. The differences are 10, 10 and 15. For the first three books the GCD is 10. Adding the last book gives the GCD of 10 and 15, which is 5. Check: all of 10, 20, 30, 45 leave remainder 0 by 5.

**Why this example?** It shows that one book can shrink the answer for the whole stretch.

### Brute force

For each question, go through all books in the stretch. With 40000 questions on long stretches that is over a billion steps.

### Optimal

Two codes leave the same remainder by d exactly when d divides their difference. If d divides each difference of neighbours, it divides every difference in the stretch, because any such difference is a sum of neighbouring ones. So the answer is the GCD of the neighbouring differences. The GCD of equal codes is 0, which fits the rule. To answer many stretches, store the GCD of every block of length 1, 2, 4, 8 and so on. A stretch is covered by two blocks that may overlap. Overlap is harmless, since taking a value twice does not change a GCD.

## Writing The Solution

Read the input, call `sameRemainder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-library-shelf-same-remai-run]]

The time complexity is O((n + q) log n + n log V) and the extra space is O(n log n).

Common mistake: taking the GCD of the codes themselves. That only finds divisors that give remainder 0.

**Same remainder means d divides the differences.**
