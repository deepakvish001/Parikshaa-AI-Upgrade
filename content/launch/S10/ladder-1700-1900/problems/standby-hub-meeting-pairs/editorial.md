## Problem

**Count the pairs of pilots whose visit days ever coincide.**

```text
Input   Output
4       3
4 1
6 3
6 4
3 0
```

The test is the remainder modulo the gcd of the two periods. Three of the six pairs pass it.

## Understand The Problem

- A pilot is a pair of period and remainder.
- Two pilots meet if `b_i` and `b_j` agree modulo `gcd(a_i, a_j)`.
- Days never end, so any common solution counts.

> **Note:** Each pair has its own gcd, and there are far too many pairs to look at one by one.

## Coming Up With The Solution

### Example 1: periods 4 and 6

Take pilots with `(4, 2)` and `(6, 0)`. The gcd is 2. Both remainders are even, so they meet, on day 6. Change the second to `(6, 1)` and they never do: one is on even days, the other on odd days.

**Why this example?** It shows that only the gcd of the periods matters, not the periods themselves.

### Brute force

Test every pair. With 50000 pilots that is more than a billion gcd computations.

### Optimal

We want pairs with a given gcd `g`, grouped by `b mod g`. Counting pairs whose periods are both multiples of `d` is easy, and `gcd = g` follows by Möbius inversion: add `μ(d/g)` times the number of pairs with equal `b mod g` among multiples of `d`. Loop over all `d`, gather the pilots, and for each divisor `g` with non-zero `μ` count remainders in a small array.

## Writing The Solution

Read the input, call `meetingPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:standby-hub-meeting-pairs-run]]

The time complexity is O(A log^2 A + n · s), s = squarefree divisor pairs of one period and the extra space is O(n + A log A).

Common mistake: Adding over all `g` without `μ`, which counts a pair once for every common divisor.

**When a condition depends on the gcd, group by divisors and undo the overcount with Möbius.**
