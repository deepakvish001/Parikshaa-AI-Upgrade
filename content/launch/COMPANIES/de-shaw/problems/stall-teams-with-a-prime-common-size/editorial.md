## Problem

**Count the teams of exactly `k` sellers whose greatest common divisor is prime.**

```text
Input        Output
4 2          4
6 10 35 21
```

Each of the primes 2, 3, 5 and 7 divides exactly two numbers, so each gives one pair with that common size. No pair has a larger size, so the answer is 4.

## Understand The Problem

- `a[i]` is the number of laddoos of seller `i`.
- The common size of a team is the gcd of its numbers.
- Only teams of exactly `k` sellers count.

> **Note:** Sellers with equal numbers are still different sellers, so choose counts use how many sellers have each value.

## Coming Up With The Solution

### Example 1: a multiple that is not prime

Take `k = 2` and numbers 3, 6, 9, 12. Multiples of 3: all four, so 6 pairs. Size 6 has 6 and 12, one pair, common size exactly 6. Size 9 and size 12 have one seller each. So exact(3) = 6 - 1 = 5, and 3 is prime, so the answer is 5.

**Why this example?** It shows that the pair with size 6 must be removed from the count of 3.

### Brute force

Look at every team of `k` sellers. There are far more than any computer can check.

### Optimal

Counting teams where every number is divisible by `d` is easy: if `c` sellers are multiples of `d`, it is `C(c, k)`. Such a team has a common size that is a multiple of `d`. So `exact(d) = C(c, k) - exact(2d) - exact(3d) - ...`. Work from the largest value down to 2, so larger sizes are ready. A sieve tells which `d` are prime, and only their counts are added. Factorials and inverses modulo the prime give `C`. The loops over multiples take about `V log V` steps.

## Writing The Solution

Read the input, call `primeTeams`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stall-teams-with-a-prime-commo-run]]

The time complexity is O(n + V log V), V is the largest value and the extra space is O(V).

Common mistake: subtracting `C` of the multiples instead of their exact counts. Teams are then removed many times.

**Count the easy "divisible by d" groups, then peel off the bigger sizes.**
