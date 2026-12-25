## Problem

**How do many buyers take from one stock number without overselling, and without a mutex?**

```text
Input          Output
5 2            2 1
1 4 2          90
2 3 40 90 70
```

In sample 1 there are 5 boxes and four buyers of 2. Two succeed, one box is left, and 90 is the biggest bill.

## Understand The Problem

- All buyers of one line arrive together and want the same number.
- The bills of one line may be written in any order, the maximum is still the same.

> **Note:** `fetch_sub` cannot refuse, so it alone cannot keep the stock from going below zero.

## Coming Up With The Solution

### Example 1: one failed exchange

The stock is 7 and two buyers want 4. Both read 7. The first exchanges 7 for 3 and succeeds. The second asks to exchange 7 for 3, but the counter holds 3, so it fails and its variable becomes 3. Now 3 is less than 4 and it returns `false`.

**Why this example?** the failed exchange is what stops the second buyer from using an old number.

### Brute force

A mutex around check and subtract is correct, but it makes a lock for something one machine instruction can do.

### Optimal

`compare_exchange` writes the new value only if the counter still equals the expected one, as one step. Otherwise it reports failure and hands back the current value. So read, decide, try to write, and on failure decide again. The maximum is the same loop: stop when the stored value is already not smaller than yours.

## Writing The Solution

Read the input, call `takeIfEnough`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(t * k^2) and the extra space is O(1).

Common mistake: checking with `load` and then calling `fetch_sub`, or trying the exchange only once.

**Decide from a value, and write only if that value is still there.**
