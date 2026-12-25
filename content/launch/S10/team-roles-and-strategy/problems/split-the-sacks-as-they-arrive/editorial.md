## Problem

**After each arrival, share all lots between two members so that the later one finishes as early as possible.**

```text
Input     Output
4         3 2
2 6 3 1   2 1
6 2 3 5   7 2
          4 1
```

With three lots, lot 1 suits Meera and lot 2 suits Kabir; sharing lot 3 evenly makes both finish at 7/2.

## Understand The Problem

- Any fraction of a lot is allowed.
- The two members work side by side.
- Each arrival asks for a fresh plan.

> **Note:** In a best plan both finish at the same time, else a little work could move over.

## Coming Up With The Solution

### Example 1: who should take what

Lot A takes Meera 2 and Kabir 8 minutes, lot B takes Meera 6 and Kabir 3. Meera gets A, Kabir gets B: 2 and 3 minutes. To level them, move a part of B to Meera: a fraction `y` gives 2 + 6y = 3 − 3y, so y = 1/9 and both work 8/3 minutes.

**Why this example?** It shows that only one lot needs sharing.

### Brute force

Trying every shared lot and every split of the others takes about n² · 2^n work.

### Optimal

Sort the lots by `a / b`. A lot early in this order is cheap for Meera compared with Kabir, so Meera takes a prefix and Kabir the rest, with one lot shared. Let `S` be Kabir's minutes for all lots. The shared lot is the first where the prefix sum of `a + b` reaches `S`. If `A` and `B` are the sums of `a` and `b` before it, the time is `(A · b + a · (S − B)) / (a + b)`. Ranks are known from the whole input, so a Fenwick tree holds both sums, and one descent finds the shared lot. Reduce with gcd.

## Writing The Solution

Read the input, call `splitTimes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:split-the-sacks-as-they-arrive-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: sorting by Meera's minutes alone. What matters is the ratio to Kabir's.

**Divisible work: order by ratio, and only one item is split.**
