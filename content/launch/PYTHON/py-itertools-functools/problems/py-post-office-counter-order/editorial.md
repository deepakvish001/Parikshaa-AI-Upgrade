## Problem

**In which order should the counters be visited so that the final charge is smallest?**

```text
Input       Output
2 10        bag weigh
weigh 1 5   26
bag 2 1
```

With bag first the charge is 21 and then 26; the other order gives 31, so bag goes first.

## Understand The Problem

- Every order multiplies `x` by the same product, so only the added part differs.
- Equal charges are decided by the list of names.
- The numbers are far larger than 64 bits, which Python handles exactly.

> **Note:** a float holds about 16 digits, and `p` has up to 19.

## Coming Up With The Solution

### Example 1: two neighbours

Take counters A `(3, 2)` and B `(2, 5)` and a charge `c`. A then B gives `(3c + 2) * 2 + 5 = 6c + 9`. B then A gives `(2c + 5) * 3 + 2 = 6c + 17`. So A goes first, whatever `c` is: 2 * 1 is less than 5 * 2.

**Why this example?** the current charge cancels, so one comparison settles any pair of neighbours.

### Brute force

Try all orders and keep the best. It proves the answer for small `n`, but `12` counters already give 479001600 orders and `n` is `500`.

### Optimal

For neighbours `a` and `b`, `a` should go first when `p_a * (m_b - 1) < p_b * (m_a - 1)`. This is the comparison of `p / (m - 1)` without any division, so adding-only counters (`m = 1`) come last by themselves. The rule is consistent, so sorting with it gives the best order. When the two sides are equal the swap changes nothing, and the smaller name goes first. `cmp_to_key` turns the comparison into a sort key, and `reduce` carries the charge through the counters.

## Writing The Solution

Read the input, call `best_order`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: sorting by the float `p / (m - 1)`, which calls different large values equal.

**If swapping two neighbours tells which is better, that test is your sort order.**
