## Problem

**Which booked letters have no receipt, and which receipts have no booking?**

```text
Input         Output
1             2
3 4           kota 1 asha
agra 1 ravi   agra 2 john
kota 1 asha   1
agra 2 john   puri 7
agra 1
puri 7
puri 7
agra 1
```

`agra 1` is matched. `kota 1` and `agra 2` are still pending, in booking order. The two scans of `puri 7` make one stray.

## Understand The Problem

- The key is the pair (`office`, `number`), never one of them alone.
- Receipts can repeat.
- The two answers are the same question asked from both sides.

> **Note:** `isin` on one column at a time does not test a pair.

## Coming Up With The Solution

### Example 1: crossed pairs

Book `agra 1` and `kota 2`, and receive `agra 2` and `kota 1`. Office `agra` appears in the receipts and so does number 1, yet `agra 1` was never received. A merge on both columns finds no match, so both letters are pending and both receipts are strays.

**Why this example?** checking the columns separately would call both letters delivered.

### Brute force

For every booked letter, search the whole receipt list, and for every receipt search the bookings. This is correct but takes `b * r` steps in Python.

### Optimal

Remove repeated receipts. Merge `booked` with them on both columns with `how="left"` and `indicator=True`; the rows marked `left_only` are the pending ones, and a left merge keeps the order of the left table. Then merge the distinct receipts with the booked keys in the same way, keep `left_only` and sort by both columns.

## Writing The Solution

Read the input, call `unmatched_letters`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((b + r) log(b + r)) and the extra space is O(b + r).

Common mistake: using two separate `isin` tests, or forgetting that repeated scans repeat the stray.

**An anti join is a left join where you keep only what found nothing.**
