## Problem

**For the rooms from `a` to `b` divisible by `k`, how many are there, what is their sum and which is the smallest?**

```text
Input       Output
2           2 212 104
101 110 4   0 0 -1
5 7 10
```

From 101 to 110 only 104 and 108 are divisible by 4. From 5 to 7 nothing is divisible by 10, so the line is `0 0 -1`.

## Understand The Problem

- Both `a` and `b` belong to the corridor.
- The sum can reach about 500 thousand million, far more than an `int` holds.

> **Note:** a corridor may have no matching room at all.

## Coming Up With The Solution

### Example 1: three rooms

Take `a = 9`, `b = 15`, `k = 3`. `rangeClosed` gives 9, 10, 11, 12, 13, 14, 15. The filter keeps 9, 12, 15. The count is 3, the sum 36 and the first is 9.

**Why this example?** both ends are multiples, so leaving one out would show at once.

### Brute force

A `for` loop from `a` to `b` with a `long` sum, a counter and a variable for the first hit. Twenty corridors of a million rooms is twenty million steps, which is fast enough.

### Optimal

`IntStream.rangeClosed(a, b)` produces the numbers one at a time, so no list is stored. `filter` keeps the multiples of `k`. Each final step, `count`, `sum` or `findFirst`, uses up the stream, so a small helper makes a fresh one each time. `asLongStream()` turns the values into `long` before adding. `findFirst` returns an `OptionalInt`, and `orElse(-1)` covers the empty case.

## Writing The Solution

Read the input, call `bulbRound`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * (b - a)) and the extra space is O(1).

Common mistake: using `range`, which drops room `b`, or calling `sum()` on the `IntStream` and getting a wrapped number.

**A closed range needs `rangeClosed`, and a big total needs `long`.**
