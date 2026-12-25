## Problem

**Count the sets of boxes whose prices add up to exactly `k`.**

```text
Input     Output
4 5       4
2 0 3 5
```

The prices are 2, 0, 3 and 5 with `k = 5`. The boxes 2 and 3 give 5, and so does the box of 5 alone. The free box may join either set or stay out, so there are 4 ways.

## Understand The Problem

- Boxes are different objects, even with equal prices.
- A free box doubles the choices: taken or not.
- The count can be huge, so print it modulo 1000000007.

> **Note:** This is a counting question, so the table stores numbers, not yes or no.

## Coming Up With The Solution

### Example 1: two equal boxes and a free one

Take prices 3, 0 and 3 with `k = 3`. Start with one way for 0. After the first 3, totals 0 and 3 have one way each. The free box doubles them to two each. After the second 3, total 3 gets its old 2 plus the 2 ways of total 0, so 4.

**Why this example?** It shows both traps at once, equal prices and a price of zero.

### Brute force

Check every set of boxes. With 100 boxes there are 2^100 sets.

### Optimal

Let `ways[s]` be the number of sets with total `s`, using the boxes seen so far. A new box of price `x` keeps all old sets and also extends every set of total `s - x`. So add `ways[s - x]` to `ways[s]`. Walk `s` from `k` down to `x`, so the old value is read. For `x = 0` this adds `ways[s]` to itself, which is exactly right. Take the modulo after each addition.

## Writing The Solution

Read the input, call `countBills`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:festival-sweet-boxes-exact-bil-run]]

The time complexity is O(n · k) and the extra space is O(k).

Common mistake: skipping free boxes or stopping the loop at 1.

**For counting, add the old ways; let zero behave like any price.**
