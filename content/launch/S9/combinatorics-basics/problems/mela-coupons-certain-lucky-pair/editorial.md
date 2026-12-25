## Problem

**Find how many coupons force a lucky pair, and how many largest dull sets there are.**

```text
Input   Output
20 9    12 8
```

With `m = 9` there are `3` coupons each with remainder `1` and `2`, and `2` with every other remainder. The bigger sides give `1 + 3 + 3 + 2 + 2 = 11`.

## Understand The Problem

- "Certain" means even the unluckiest draw must hold a lucky pair. So we need the largest dull set.
- A draw of that size plus one can never be dull.
- A box with `m = 1` makes every pair lucky.

> **Note:** The box can hold up to `10^18` coupons, so we never list them. The group sizes come from `n // m` and `n % m`.

## Coming Up With The Solution

### Example 1: seven coupons and m = 4

Coupons `1..7`, `m = 4`. Remainder `0` is `{4}`, remainder `2` is `{2, 6}`, and each gives at most one coupon. Remainders `1` and `3` are `{1, 5}` and `{3, 7}`: keep one full side, `2` coupons. The largest dull size is `4`, so pull `5`. The sets number `1 · 2 · 2 = 4`.

**Why this example?** It has all three kinds of group: remainder zero, the middle one and a normal pair.

### Brute force

Test every set of coupons. That is `2^n` sets, already hopeless near `n = 40`.

### Optimal

Coupons `x` and `y` are lucky when their remainders add to `0` or `m`. So the groups never affect each other: sizes add and choices multiply. Remainder `0` allows one of its `n // m` coupons. The same holds for `m / 2` when `m` is even. A pair `r`, `m - r` keeps its whole bigger side, since mixing the sides makes a lucky pair. Equal non-empty sides give two choices. The first answer is size plus one, or `-1` when the size is already `n`.

## Writing The Solution

Read the input, call `couponDraw`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mela-coupons-certain-lucky-pai-run]]

The time complexity is O(m) and the extra space is O(1).

Common mistake: giving two choices to a pair whose sides are both empty, which happens when `m` is larger than `n`.

**To force something, find the biggest set that avoids it and add one.**
