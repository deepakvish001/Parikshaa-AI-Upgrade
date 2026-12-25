## Problem

**Share the bonus in whole rupees, in the ratio of the bags carried.**

```text
Input   Output
3 10    5 3 2
3 2 1
```

The total is 6 bags. The fair shares are 5, 3.33 and 1.67, so the whole parts add to 9. The last rupee goes to coolie 3.

## Understand The Problem

- `bags[i]` is the weight of coolie `i` in the sharing.
- The payments always add up to `money` exactly.
- The leftover is smaller than `n`, so nobody gets two extra rupees.

> **Note:** A floating number holds about 16 digits. A payment here can have 18, and two dropped fractions can differ only very far after the point.

## Coming Up With The Solution

### Example 1: three equal coolies

Take 11 rupees and bags 4, 4, 4. Each fair share is 11 × 4 / 12, so 3 whole rupees with remainder 8. Two rupees are left. All remainders are equal, so coolies 1 and 2 get them: 4 4 3.

**Why this example?** The equal remainders show that the tie rule decides who is paid, and that it needs exact values.

### Brute force

Round everyone down and then search all coolies for the best remainder once for every leftover rupee. With 40000 coolies this is about 1.6 billion steps.

### Optimal

Every fair share has the same bottom number `total`. So divide `money × bags[i]` by `total`: the quotient is the payment and the remainder is the dropped fraction times `total`. Compare remainders as whole numbers. The product reaches `10^30`, so use `__int128` in C++ and C, BigInteger in Java, BigInt in JavaScript. Sort by remainder, largest first, keeping the list order for equal ones, and pay one extra rupee to the first `left` coolies.

## Writing The Solution

Read the input, call `shareBonus`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:coolie-festival-bonus-split-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: using `double` for the share. It looks right on small inputs and is off by many rupees on large ones.

**When all fractions have the same bottom, compare the remainders, never the decimals.**
