## Problem

**Fill a table with one row a seat, where each pair of columns holds the sine and the cosine of one angle.**

```text
Input       Output
1           0.000000 1.000000 0.000000 1.000000
3 4 0 100   0.841471 0.540302 0.099833 0.995004
            0.909297 -0.416147 0.198669 0.980067
```

With `d = 4` and base 100 the divisors are 100 to the power 0 and 100 to the power 1/2, so 1 and 10. Seat 1 gives sin 1, cos 1, sin 0.1 and cos 0.1.

## Understand The Problem

- `d` columns have only `d/2` speeds, since a pair shares its angle.
- `start` moves the seats and nothing else.
- Every value is between -1 and 1, however far the seat is.

> **Note:** The rows need no training and have no last seat, so a longer text simply reads further along the same waves.

## Coming Up With The Solution

### Example 1: one seat by hand

Take `d = 4`, base 16 and seat 8. The divisors are 1 and 4, so the angles are 8 and 2. The row is sin 8 = 0.989, cos 8 = -0.146, sin 2 = 0.909, cos 2 = -0.416.

**Why this example?** It shows that the second pair moves four times more slowly than the first.

### Brute force

Two loops, over seats and pairs, with a sine and a cosine inside. It is right, and it does the same number of steps, but each one runs in slow Python.

### Optimal

Shape the seats as `(n, 1)` and the divisors as `(d/2,)`. NumPy stretches both and the division gives all angles, shape `(n, d/2)`. Write their sines to the columns 0, 2, 4, ... and their cosines to 1, 3, 5, ... with a step of two.

## Writing The Solution

Read the input, call `seat_waves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n·d) and the extra space is O(n·d).

Common mistake: Putting the odd column's own number into the power. Then the sine and the cosine of a pair wave at different speeds and are no longer a pair.

**One angle for two columns, and each next pair waves more slowly.**
