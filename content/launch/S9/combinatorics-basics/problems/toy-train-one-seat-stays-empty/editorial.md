## Problem

**Count the favourite lists that seat all children and leave seat `x` empty.**

```text
Input   Output
9 5 5   20000
```

Seat `5` splits `9` seats into `4` and `4`. With `1` child in front there are `5 · 4 · 125 = 2500` lists, and the other splits give `7500, 7500, 2500`.

## Understand The Problem

- A list names one favourite seat for every child, in ticket order.
- Children only walk forward, so an empty seat is never walked past.
- With `c ≥ s` no seat can stay empty.

> **Note:** If seat `x` is empty at the end, nobody who likes an earlier seat crossed it, and nobody who likes it exists.

## Coming Up With The Solution

### Example 1: the front part on its own

Take `3` seats and `2` children, and ask that both sit. Add a fourth seat and join the ends. All `16` lists seat both and leave `2` of the `4` seats empty. By turning the circle, the extra seat is empty in `16 · 2 / 4 = 8` lists. Those are exactly the good lists of the straight train.

**Why this example?** This is the heart: both sides of seat `x` are such small trains.

### Brute force

Try all `s^c` lists. Even `10` seats and `8` children give `10^8`.

### Optimal

Seat `x` empty means `j` children like seats before it, `c - j` like seats after it, and each group fits on its own side. The two sides do not touch each other. Choose the front group in `C(c, j)` ways. A side with `L` seats and `k ≤ L` children has `(L+1-k)(L+1)^(k-1)` good lists, by the circle above, and `1` list when `k = 0`. Add the products over every `j` with `j ≤ x-1` and `c-j ≤ s-x`.

## Writing The Solution

Read the input, call `countLists`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:toy-train-one-seat-stays-empty-run]]

The time complexity is O(c · log s) and the extra space is O(c).

Common mistake: letting `j` run past the seats of a side, where the formula gives nonsense.

**To count a row that must not overflow, add one seat and make it round.**
