## Problem

**Add the locker numbers that exactly one painter paints.**

```text
Input      Output
1          99
1 20 3 4
```

Painter one paints 3, 6, 9, 12, 15, 18 and painter two paints 4, 8, 12, 16, 20. Only 12 is shared, so the sum of the rest is 99.

## Understand The Problem

- A locker gets exactly one coat if one of `a` and `b` divides its number, but not both.
- Both ends of the range count.
- The answer is a sum of numbers, not a count of lockers.

> **Note:** Lockers with two coats must leave the sum fully, not just once.

## Coming Up With The Solution

### Example 1: numbers 2 and 3 up to 12

Take 1 to 12 with a = 2 and b = 3. The multiples of 2 add to 2 * (6 * 7 / 2) = 42. The multiples of 3 add to 3 * (4 * 5 / 2) = 30. The common multiples 6 and 12 add to 18. The result is 42 + 30 - 36 = 36.

**Why this example?** It has two common multiples, so taking them away only once gives a clearly different answer.

### Brute force

Check every locker. With 10^4 corridors of 10^9 lockers that is 10^13 checks.

### Optimal

The multiples of `m` up to `n` are `m, 2m, ..., km` with `k = n // m`, so their sum is `m * k(k+1) / 2`. Two coats means a multiple of `c = lcm(a, b) = a / gcd(a, b) * b`. These numbers are in both sums, so use `S(a) + S(b) - 2 S(c)`. For the range, take the value at `R` minus the value at `L - 1`.

## Writing The Solution

Read the input, call `oneCoatSum`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-lockers-painted-once-run]]

The time complexity is O(t log(a + b)) and the extra space is O(1).

Common mistake: using `a * b` as the common multiple. For 4 and 6 the common multiples start at 12, not at 24.

**Exactly one of two sets: add both and remove the overlap twice.**
