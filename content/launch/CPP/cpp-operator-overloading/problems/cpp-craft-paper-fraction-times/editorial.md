## Problem

**How can a fraction be multiplied by an `int` from either side?**

```text
Input       Output
1           10/21 2/3 2/3 10/21
2 3 5 7 1
```

2/3 times 5/7 is 10/21, and both `x * 1` and `1 * x` give 2/3 again.

## Understand The Problem

- `Fraction(n, d)` already reduces and keeps the sign on top.
- `k` may be negative or zero.

> **Note:** `x * k` and `k * x` are two different calls for the compiler.

## Coming Up With The Solution

### Example 1: a negative number on the left

Take `x = 5/8` and `k = -4`. `k * x` calls the version with `int` first, which hands over to `x * k`. That builds `Fraction(-20, 8)`, and the constructor turns it into `-5/2`.

**Why this example?** it needs the left-hand version and the reducing step together.

### Brute force

Turn `k` into a `Fraction(k, 1)` at every place it is used and multiply two fractions. It is correct, but every caller has to remember to do it.

### Optimal

C++ looks for `operator*` with exactly the types on both sides. Write one function for each pair. The mixed ones cannot both be members, because `k` is not an object. Write `x * k` once and let `k * x` call it, so the two can never disagree. The result is a new value, so return it by value. `k * x * y` works by itself: the first product is a `Fraction`, which is then multiplied by `y`.

## Writing The Solution

Make one `Fraction`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * log d) and the extra space is O(1).

Common mistake: changing `num` of a copy, which skips the constructor and leaves `6/4`.

**For a sign that works from both sides, write both, and let one call the other.**
