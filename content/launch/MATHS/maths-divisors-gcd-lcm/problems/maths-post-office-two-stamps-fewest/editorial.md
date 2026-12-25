## Problem

**Make exactly `c` paise from stamps of `a` and `b` with the fewest stamps.**

```text
Input       Output
1           20
21 13 300
```

5 × 21 + 15 × 13 = 300, which is 20 stamps, and it is the only way.

## Understand The Problem

- Both counts are zero or more; stamps are never taken back.
- There are many parcels, so each one must be answered in a few steps.
- `c` can be 10^12, so counting stamps one by one is too slow.

> **Note:** Let `g = gcd(a, b)`. Every sum of the two stamps is a multiple of `g`, so `g` must divide `c`. That is needed, but not enough: 3 and 5 cannot make 4.

## Coming Up With The Solution

### Example 1: stamps of 7 and 3

To make 24 paise, x stamps of 7 work when 24 - 7x divides by 3. That happens for x = 0 and x = 3. With x = 0 you need 8 stamps. With x = 3 you need 3 + 1 = 4 stamps.

**Why this example?** The valid counts of the big stamp are 3 apart, which is 3/g. The largest one wins.

### Brute force

Try every count of one stamp. That is up to 10^12 tries for one parcel, far too slow.

### Optimal

Call the bigger stamp `a`. Extended Euclid finds `s` with `s·a ≡ g (mod b)`, so one valid count is `x = (c/g)·s mod (b/g)`. All valid counts differ by `b/g`. Each such step trades `a/g` small stamps for `b/g` big ones, and since `b/g ≤ a/g` the total never grows. So jump to the largest valid `x` with `a·x ≤ c`. If even the smallest is too big, print -1. Multiply only remainders, so the product stays in 64 bits.

## Writing The Solution

Read the input, call `fewestStamps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-post-office-two-stamps-f-run]]

The time complexity is O(log(min(a, b))) per parcel and the extra space is O(1).

Common mistake: taking `c / a` big stamps at once and giving up when the rest does not fit.

**gcd says which sums exist, and extended Euclid says where the solutions are.**
