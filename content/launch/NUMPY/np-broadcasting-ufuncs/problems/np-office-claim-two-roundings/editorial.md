## Problem

**How do you round the same money in two different ways without any loop?**

```text
Input     Output
1         4 4
2 2       11 11
110 320
1010 75
```

In sample 1, worker 0 has bills of 1.10 and 3.20 rupees. HR rounds them to 1 and 3 and gets 4. The bank adds them to 4.30 and rounds once, also to 4; the two desks do not always agree like this.

## Understand The Problem

- The tie rule matters only when exactly 50 paise are left over.
- Rounding before adding and after adding can give different totals.

> **Note:** `np.round` does not use the school rule. A half goes to the even neighbour.

## Coming Up With The Solution

### Example 1: two bills of 2.50 rupees

Take the bills 250 and 450 paise. HR turns them into 3 and 5 and gets 8. The bank first adds them to 700, which is exactly 7 rupees, so its answer is 7. Calling `np.round` on each bill would give 2 and 4, total 6, which is neither.

**Why this example?** one small choice of order or tie rule moves the total by a whole rupee.

### Brute force

Loop over the workers and bills, use `divmod` by 100, and decide each tie with an `if`. It is correct, but it is plain Python work on every single bill.

### Optimal

For HR, `(paise + 50) // 100` adds half a rupee and floors, which also works for negative numbers, and `sum(axis=1)` adds each row. For the bank, sum the paise first, divide by 100 and call `np.round`. A half is stored exactly in a float, so the tie is seen correctly. Change the result to `int64`.

## Writing The Solution

Read the input, call `claim_totals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(t * m * n) and the extra space is O(m * n).

Common mistake: using `astype(np.int64)` to round. It cuts towards zero, so a refund of -1.9 rupees becomes -1.

**Know the tie rule of the function you call, and decide whether to round before or after adding.**
