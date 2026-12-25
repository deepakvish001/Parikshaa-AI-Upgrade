## Problem

**After each arrival, print the smallest total walk over all orders of the present stalls.**

```text
Input   Output
3       0
2 3 1   3
1 4 0   9
3 1 5
```

One stall needs no walking. For two stalls the order 2, 1 costs 3, and for three the order 2, 1, 3 costs 9.

## Understand The Problem

- A left-gate buyer walks the widths of the stalls before her stall.
- A right-gate buyer walks the widths of the stalls after it.
- The row may be rearranged after every arrival.

> **Note:** The cost is a sum over pairs, so a new stall only adds pairs and never changes the best order of the old ones.

## Coming Up With The Solution

### Example 1: two stalls and a swap

Stall P has w 2, a 6, b 0. Stall Q has w 1, a 1, b 0. With P first, Q's 1 buyer walks 2. With Q first, P's 6 buyers walk 1 each, so 6. P goes first: keys 6/2 = 3 and 1/1 = 1.

**Why this example?** It shows that the width matters as well as the number of buyers.

### Brute force

Try every order after every arrival. That is factorial work, and even recomputing all pairs is over a billion steps.

### Optimal

Compare neighbours i and j. Only their pair changes: i first costs `a_j w_i + b_i w_j`. So i should be first when `(a_i - b_i) / w_i` is larger. The best row is sorted by this key, and new stalls slip into it. The new stall x pays `a_x` times the width ahead, `w_x` times the `b` ahead, `b_x` times the width behind and `w_x` times the `a` behind. Three Fenwick trees over the key ranks give these sums.

## Writing The Solution

Read the input, call `rowCosts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-gate-stall-row-after-each-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: sorting by `a / w` and forgetting the buyers from the other gate, or printing only the change instead of the running total.

**Find the order by swapping neighbours, then count the new pairs with a Fenwick tree.**
