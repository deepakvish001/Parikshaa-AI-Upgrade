## Problem

**Print the shortest tape that holds both orders, and the alphabetically smallest one among the shortest.**

```text
Input   Output
abc     abacd
bad
```

The orders are abc and bad. They can share `b` or `a`, but not both in one order, so 3 + 3 - 1 = 5 patches are needed. Among the tapes of 5 patches, abacd comes first.

## Understand The Problem

- Holding an order means it appears in the tape in sequence, with gaps allowed.
- Length comes first; alphabetical order only decides between equal lengths.
- One tape patch may serve both orders.

> **Note:** The first shortest tape a table gives is not always the smallest one, so the choice must be made carefully.

## Coming Up With The Solution

### Example 1: orders that share one letter

Take `qp` and `rp`. Only `p` can be shared, so the tape has 3 patches: `qrp` or `rqp`. Both are shortest. `q` comes before `r`, so the answer is `qrp`.

**Why this example?** Two tapes have the same length here, which is where the tie rule matters.

### Brute force

At each step try the next patch from either order and keep the best finished tape. Without memory this doubles again and again, far too slow for 1000 patches.

### Optimal

Let `need[i][j]` be the shortest tape length for what is left, `a` from `i` and `b` from `j`. Fill it from the ends backwards. Then walk from the front. If the two current letters are equal, take that letter once. If not, taking `a[i]` leads to `need[i+1][j]` and taking `b[j]` to `need[i][j+1]`. Choose the smaller length; if they are equal, choose the smaller letter. That makes every place of the tape as small as possible. Add what is left of the other order.

## Writing The Solution

Read the input, call `oneTape`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tailor-one-tape-two-orders-run]]

The time complexity is O(n · m) and the extra space is O(n · m).

Common mistake: always taking from the first order on a tie, or walking the table from the back, where the tie rule cannot be applied letter by letter.

**To get the smallest string, store lengths for suffixes and decide from the front.**
