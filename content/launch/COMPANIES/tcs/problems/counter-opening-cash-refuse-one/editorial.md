## Problem

**Find the smallest opening cash so that the drawer never goes below zero, when one withdrawal may be refused.**

```text
Input       Output
4           3
-3 5 -8 4
```

The totals are -3, 2, -6, -2, so without a refusal she needs 6. Refusing the 8 gives -3, 2, 2, 6, so 3 is enough.

## Understand The Problem

- The answer is decided only by the lowest running total, never by the final total.
- Refusing a deposit is not allowed, and it would never help anyway.
- The totals can pass the 32-bit range, so use 64-bit numbers.

> **Note:** Refusing the biggest withdrawal is tempting, but a big one that comes late may not touch the lowest point at all.

## Coming Up With The Solution

### Example 1: a late big withdrawal

Take -5, 3, -6. The totals are -5, -2, -8. Refusing the 6 leaves a lowest total of -5. Refusing the 5 leaves totals 0, 3, -3, a lowest of -3. So the smaller withdrawal is the right one to refuse.

**Why this example?** Here the biggest withdrawal is the wrong choice, so it shows why each one must be checked.

### Brute force

Refuse each withdrawal in turn and walk the whole list again. With 100000 requests that is about 10^10 steps.

### Optimal

If request i is refused, the totals before i do not change. Every total from i onwards rises by the refused amount. So the new lowest point is the smaller of two numbers: the lowest total before i, and the lowest total from i to the end plus that amount. The first is kept while walking forward. The second is a suffix minimum computed once. Take the best choice, and also the choice of refusing nothing.

## Writing The Solution

Read the input, call `openingCash`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:counter-opening-cash-refuse-on-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: picking the withdrawal to refuse by a rule of thumb, such as the biggest one or the first one that causes a shortfall.

**Removing one element shifts the whole suffix, so prefix and suffix minima answer every choice in constant time.**
