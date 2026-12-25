## Problem

**Find the fewest payments that leave every shop even.**

```text
Input    Output
3 2      2
1 2 10
1 3 5
```

The balances are +15, -10 and -5. No two of them cancel, so one group of three shops needs two payments.

## Understand The Problem

- A record `a b x` adds `x` to the balance of `a` and takes `x` from `b`.
- Shops with balance 0 need no payment.
- The answer is 0 when all balances are 0.

> **Note:** A payment may go between any two shops, so the old records stop mattering once the balances are known.

## Coming Up With The Solution

### Example 1: two groups hiding in one list

Take balances 7, -3, -4, 2, -2. The first three add to zero and the last two add to zero. The first group needs two payments and the second needs one, so 3 in all, not 4.

**Why this example?** Only one opposite pair is easy to see. The group of three shows that pairs are not enough.

### Brute force

Take the first open shop, try every zero sum group that holds it and repeat on the rest. The number of ways to cut 16 shops into groups is about 10 billion.

### Optimal

A group of s shops with sum 0 needs s - 1 payments, so with k open shops and g groups the answer is k - g. For every mask, keep its sum and `groups[mask]`. To build it, remove one shop at a time and take the largest `groups` of the smaller masks. Add 1 if the sum of the mask is 0, because the last shop added closes a group. Keep sums in 64 bits.

## Writing The Solution

Read the input, call `fewestPayments`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-fewest-payments-to-set-run]]

The time complexity is O(m + 2^k · k), k ≤ 16 is the number of shops that are not even and the extra space is O(2^k).

Common mistake: always paying from the biggest debtor to the biggest creditor. It can cross two groups and add an extra payment.

**Fewest transfers means the most groups that already add to zero.**
