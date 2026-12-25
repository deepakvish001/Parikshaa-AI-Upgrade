## Problem

**Return the n-th smallest number whose prime factors all come from the given list.**

```text
Input   Output
8 3     9
2 3 7
```

With the primes 2, 3 and 7 the list starts 1, 2, 3, 4, 6, 7, 8, 9. The eighth entry is 9.

## Understand The Problem

- `1` has no prime factor at all, so it is the first lucky number.
- Each number counts once, even if it can be made in several ways.
- The list of primes need not contain 2.

> **Note:** The answer fits in 31 bits, but a product that is not yet taken may be larger.

## Coming Up With The Solution

### Example 1: two primes with a repeat

Use the primes 2 and 5. Start with 1. The products waiting are 2 and 5, so take 2. Now 4 and 5 wait, so take 4. Then take 5, then 8, then 10. The number 10 comes from 2 times 5 and from 5 times 2, and it must be written once.

**Why this example?** It shows that two primes can offer the same number at the same moment.

### Brute force

Test each integer by dividing out the primes. The answer can be hundreds of millions, so most of the work is spent on numbers that are not lucky.

### Optimal

Every lucky number above 1 is a prime times an earlier lucky number. So each prime makes a sorted stream of products. Keep one position for each prime and take the smallest product each time. Move all the primes that gave that product. A heap finds the smallest quickly. An interviewer may then ask how duplicates can be avoided without comparing.

## Writing The Solution

Read the input, call `nthJersey`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-lucky-jersey-numbers-n-run]]

The time complexity is O(n · k) and the extra space is O(n + k).

Common mistake: moving only one prime on a tie, which writes the same number twice, or storing products in 32 bits.

**Merge the sorted streams and write each value once.**
