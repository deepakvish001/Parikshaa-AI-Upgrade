## Problem

**Give every real word scores from two readers, one that saw the words up to it and one that saw the words from it to the end.**

```text
Input         Output
1             8.377536 0.363399 0.179726
2 3 1 1 1 1   10.604303 0.000000 0.000000
3 1
1 0 0
2 50 50
1
0.5
0
1
1
0
1
10
```

At the first word of row 1 both readers hold 0.761594, and V weighs them 1 and 10, which gives 8.377536.

## Understand The Problem

- Both states of a word include the word itself.
- The two readers may have different state sizes, so `V` has `F+B` rows.
- Padding is after the real words only, and `T` can be wider than all of them.

> **Note:** A two-way reader needs the whole sentence first. It suits marking a finished subtitle, not guessing the next word live.

## Coming Up With The Solution

### Example 1: a short row in a wide batch

Take T = 4 and a row with real words p, q and padding. Turning everything gives pad, pad, q, p: the second reader would begin with two leftovers. Turning the real part gives q, p, pad, pad, which starts right. Its states are for q and p, so they are turned again to stand at p and q.

**Why this example?** The short row is exactly where the easy whole turn fails, while full rows hide the mistake.

### Brute force

Walk each row alone, once forward and once backward. It is right but needs hundreds of millions of small steps in plain Python at the limits.

### Optimal

Build one index table: place t takes from length - 1 - t inside the row and from t in the padding. Use it to turn the input and, since turning twice changes nothing, to turn the states back. One batch pass serves both readers. Join on the last axis, multiply by `V`, and put zeros at padding.

## Writing The Solution

Read the input, call `both_ways`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N T (F + B)^2) and the extra space is O(N T (F + B)).

Common mistake: Turning the full padded row. Rows of full length stay right, so a test with equal lengths never shows it.

**Each row turns around its own end, not the end of the batch.**
