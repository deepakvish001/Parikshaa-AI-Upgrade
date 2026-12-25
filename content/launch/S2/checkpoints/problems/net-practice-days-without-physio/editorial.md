## Problem

**Count the multiples of a up to n that are not multiples of b.**

```text
Input     Output
100 6 8   12
```

Up to 100 there are 16 multiples of 6. The lcm of 6 and 8 is 24, and there are 4 multiples of 24. So 16 - 4 = 12.

## Understand The Problem

- Practice days are exactly the multiples of `a`.
- Physio visits are the multiples of `b`.
- A day with both is a multiple of the lcm of `a` and `b`.

> **Note:** The lcm is not always `a` times `b`. For 6 and 8 it is 24, not 48.

## Coming Up With The Solution

### Example 1: a fortnight of practice

Take n = 20, a = 2 and b = 6. Practice is on 10 days. Both happen on days 6, 12 and 18. So 10 - 3 = 7 days are without the physio.

**Why this example?** Here a divides b, so the product would give a wrong lcm.

### Brute force

Visit every practice day up to n and check it against b. With n of 10^9 and a equal to 1 that is a billion steps, too slow.

### Optimal

Count practice days as n // a. Find the gcd with the remainder method, then lcm = a // gcd * b. Subtract n // lcm.

## Writing The Solution

Read the input, call `soloDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:net-practice-days-without-phys-run]]

The time complexity is O(log min(a, b)) and the extra space is O(1).

Common mistake: subtracting n // b. That also removes physio days on which there was no practice.

**Count first, then take away only the overlap.**
