## Problem

**Count the serials up to n that have exactly K primes whose square divides them.**

```text
Input   Output
20 1    7
```

Up to 20, only the squares of 2 and 3 fit. Their multiples are 4, 8, 12, 16, 20 and 9, 18, with no overlap, so 7 serials have one mark.

## Understand The Problem

- A prime counts once, however high its power.
- K = 0 asks for serials with no repeated prime.
- A serial up to 10^12 has at most 7 marks.

> **Note:** Only primes up to 10^6 can give a mark.

## Coming Up With The Solution

### Example 1: two marks overlapping

Take n = 80 and K = 1. The single primes give 20 + 8 + 3 + 1 = 32 for the primes 2, 3, 5, 7. The pairs with 36 give 2 (36 and 72). Each of those serials was counted twice in 32 and has two marks, so remove 2 * 2 = 4. The answer is 28.

**Why this example?** The factor 2 is exactly C(2, 1).

### Brute force

Factorize all serials. That is about 10^18 steps for n = 10^12.

### Optimal

For a squarefree m, floor(n / m²) counts the serials that hold all primes of m as squares. Add these by the number w of primes into S[w]. A serial with j marks appears C(j, w) times in S[w]. Binomial inversion then gives the count with exactly K marks as the sum of (-1)^(w-K) C(w, K) S[w]. Only m up to the square root of n matter.

## Writing The Solution

Read the input, call `countMarked`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:telegram-serials-with-exactly-run]]

The time complexity is O(√n log log n) and the extra space is O(√n).

Common mistake: Using only S[K], or forgetting the factor C(w, K).

**Count "at least these", then invert to "exactly K".**
