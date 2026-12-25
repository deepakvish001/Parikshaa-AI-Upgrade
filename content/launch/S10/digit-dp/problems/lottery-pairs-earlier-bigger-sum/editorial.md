## Problem

**Count the pairs x < y ≤ N where the digit sum of x is larger than that of y.**

```text
Input   Output
20      51
```

For y = 10 the weight is 1, so x from 2 to 9 counts. Adding the counts for every y up to 20 gives 51.

## Understand The Problem

- We count pairs, so two numbers are built at once.
- Padding with zeros does not change weights.
- Only the comparison of the weights matters at the end.

> **Note:** N can have 100 digits, so listing tickets is impossible.

## Coming Up With The Solution

### Example 1: pairs up to 12

Take N = 12. The upsets need the smaller ticket to be heavier. For y = 10, with weight 1, x from 2 to 9 gives 8 pairs. For y = 11, with weight 2, x from 3 to 9 gives 7 pairs. For y = 12, with weight 3, x from 4 to 9 gives 6 pairs. The total is 21.

**Why this example?** It shows how the answer grows with every new y.

### Brute force

Try all pairs. Already N = 10^6 gives about 5·10^11 pairs.

### Optimal

Choose digits of x and y together from the left. A flag says whether y still equals N so far, and another says whether x is already smaller than y. While x is not yet smaller, its digit may not exceed y's digit. Both weights can be up to 900, but only their difference matters, so keep that. The difference lies between -900 and 900. At the end, add the states with x smaller and a positive difference.

## Writing The Solution

Read the input, call `countUpsets`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lottery-pairs-earlier-bigger-s-run]]

The time complexity is O(L^2 · 19 · 4), L is the number of digits and the extra space is O(L).

Common mistake: keeping both digit sums, which makes the table hundreds of times larger.

**When only a comparison of two totals matters, store their difference.**
