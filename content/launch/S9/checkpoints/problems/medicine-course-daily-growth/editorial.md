## Problem

**Count the ordered lists of `k` multipliers, each at least 2, whose product is `N`.**

```text
Input   Output
2       4
12 2    2
10 2
```

12 is 2 · 2 · 3. Over two days the first day can take 2, 3, 4 or 6, and the second takes the rest, so there are 4 plans.

## Understand The Problem

- The order of the days matters.
- A day may not be idle, so no multiplier is 1.
- Only the exponents of the primes of `N` matter, not the primes themselves.

> **Note:** A day that may be idle is easy to count. The rule against it is removed afterwards.

## Coming Up With The Solution

### Example 1: 8 over two days

`N = 8` is three copies of 2. With idle days, two days can share 3 copies in 4 ways: 0+3, 1+2, 2+1, 3+0. With only one day allowed to be used there is 1 way, and it is counted once for each of the 2 days. So the answer is 4 - 2 = 2, the plans 2 then 4 and 4 then 2.

**Why this example?** One prime keeps the sharing easy to see.

### Brute force

Try every divisor for every day. The number of plans can be in the billions, so walking them is far too slow.

### Optimal

Factorise `N` by trial division up to its square root. If a day may multiply by 1, a prime with exponent `e` is shared over `j` days in `C(e + j - 1, e)` ways, and different primes are independent. Call the product `f(j)`. We want all `k` days busy. By inclusion and exclusion, choose the `j` days that are not forced idle, in `C(k, j)` ways, and give `f(j)` the sign `(-1)^(k - j)`. Add these terms modulo 1000000007.

## Writing The Solution

Read the input, call `coursePlans`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:medicine-course-daily-growth-run]]

The time complexity is O(q · (√N + k · (log N))) and the extra space is O(k²).

Common mistake: subtracting only the plans with one idle day. Plans with two idle days are then removed twice.

**Count freely first, then use inclusion and exclusion to forbid the empty parts.**
