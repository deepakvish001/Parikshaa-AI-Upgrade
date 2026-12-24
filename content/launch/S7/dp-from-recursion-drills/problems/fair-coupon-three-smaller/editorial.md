## Problem

**Find the most money from one coupon when each coupon is cashed or traded for three smaller ones.**

```text
Input        Output
12 2 3 4 0   13
```

The coupon 12 trades into 6, 4 and 3, and their total 13 is more than 12.

## Understand The Problem

- floor means the division drops the remainder.
- The fee is paid once for each trade.
- Every coupon is decided on its own.

> **Note:** State: the number on the coupon. Transition: cash, or trade into three smaller numbers. Base case: 0 is worth 0.

## Coming Up With The Solution

### Example 1: halves, thirds and sixths

Take a = 2, b = 3, c = 6, f = 1 and x = 18. The trade gives 9, 6 and 3. The 6 trades into 3, 2 and 1, worth 6 − 1 = 5, so keep 6. The 9 trades into 4, 3 and 1, worth 7, so keep 9. Trading 18 gives 9 + 6 + 3 − 1 = 17, so cash 18.

**Why this example?** Here trading looks fair but the fee makes cashing better, and the same number 3 appears many times.

### Brute force

Recurse on three coupons each time. With halves and n near a billion the tree has about 3 to the power 30 calls.

### Optimal

The answer for a number never changes, so store it. Dividing again and again gives floor(n / (a^i b^j c^k)). The three powers are each at most 30, so there are only a few thousand different numbers. This turns a huge tree into a small memo. A table of size n would need a billion cells, so memo is the right form here.

## Writing The Solution

Read the input, call `bestCoupon`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fair-coupon-three-smaller-run]]

The time complexity is O(L^3), L is about 30 and the extra space is O(L^3).

Common mistake: making an array of size n, or cashing the three children without trading them further.

**When states are sparse, remember them instead of filling a full table.**
