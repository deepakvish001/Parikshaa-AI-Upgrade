## Problem

**Mark every slip whose written total differs from the sum of the farmer's cans by a real amount.**

```text
Input             Output
1                 2
3 3
0.10 0.20 0.00
4.50 5.25 3.00
2.00 2.00 2.00
0.30 12.75 6.01
```

`0.10 + 0.20` is `0.30000000000000004` in a computer, which is the same as `0.30` for us. Farmer 2's three cans of `2.00` make `6.00`, so `6.01` is wrong.

## Understand The Problem

- Each row of `cans` is one farmer, so the sum runs along `axis=1`.
- The allowed difference is the same for a small total and a huge one.

> **Note:** a real mistake is at least `0.01`, and rounding noise is far below `0.001`.

## Coming Up With The Solution

### Example 1: a big week

A farmer pours 4 cans of `500.00`, a total of `2000.00`, and the slip says `2000.01`. The default `np.isclose` allows about `0.00001 * 2000.01`, which is `0.02`, and calls the slip right. With `rtol=0` and `atol=0.001` the difference `0.01` is too large.

**Why this example?** the default tolerance grows with the number, and the dairy's rule does not.

### Brute force

Turn every amount into an integer number of hundredths, add them and compare exactly. This is right, but needs a Python loop over every can.

### Optimal

`np.add.reduce` with `axis=1` adds each farmer's row. The sums carry tiny float errors, so `==` is not safe. `np.isclose` accepts `|a - b| <= atol + rtol * |b|`; setting `rtol=0` leaves only the fixed `atol`. Negate the result with `~`, because the task asks for wrong slips.

## Writing The Solution

Read the input, call `wrong_slips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(f * k) and the extra space is O(f).

Common mistake: calling `np.isclose` without `rtol=0` and trusting it on large values.

**Say which tolerance you mean: fixed, relative or both.**
