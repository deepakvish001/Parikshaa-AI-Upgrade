## Problem

**Count the orders of the prime factors of N whose partial products avoid all cracked sizes.**

```text
Input   Output
12 2    2
4 5
```

12 is 2 times 2 times 3, with three orders. The order 2, 2, 3 reaches size 4, which is cracked, so two remain. Size 5 does not divide 12.

## Understand The Problem

- Every size on a road divides N.
- A road is an order of the prime factors with repeats.
- The start 1 and the end N can be cracked too.

> **Note:** A number up to 10^18 has at most about 100000 divisors, so a table over them is small.

## Coming Up With The Solution

### Example 1: two primes used twice

Take N = 36 and the cracked size 6. Sizes: 1 has 1 way, 2 and 3 have 1, 4 has 1, 9 has 1, 6 has 0. Then 12 gets ways from 4 and 6: 1. 18 gets ways from 9 and 6: 1. 36 gets ways from 18 and 12: 2.

**Why this example?** One crack in the middle removes four of the six orders.

### Brute force

Try every number up to the square root of N to list the divisors. That is 10^9 steps when N is large.

### Optimal

Factor N with Miller-Rabin and Pollard rho, which takes about N^(1/4) steps. Write a divisor by its exponents and read them as digits of a mixed-radix number. Then every divisor with one prime less has a smaller index, so one pass in index order fills the table: ways of a divisor is the sum over its primes of ways of the divisor divided by that prime. A cracked divisor gets 0. To mark a cracked size, check that it divides N and compute its index.

## Writing The Solution

Read the input, call `countGrowths`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mosaic-growth-orders-avoiding-run]]

The time complexity is O(N^(1/4) + d·w + b·w), d divisors, w different primes and the extra space is O(d).

Common mistake: subtracting from all orders those through each cracked size. An order through two cracked sizes is subtracted twice.

**Factor first, then the problem is a path count on a small grid.**
