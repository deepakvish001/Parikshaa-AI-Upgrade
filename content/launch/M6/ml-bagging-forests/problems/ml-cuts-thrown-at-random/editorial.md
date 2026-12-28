## Problem

**Grow every tree from given random numbers, one thrown cut per column and node, and answer for new farms with the mean of the trees.**

```text
Input                 Output
1                     0.00000000 8.00000000
4 2 1 3 2 1 2
0 0
2 10
4 0
10 10
0 0 8 8
0.3333333 0.5000001
0.2000001 0.2000001
0.2000001 0.2000001
3 9
3.5 0
```

The cut on column 0 parts the yields perfectly, so its leaves say 0 and 8; farm 3 lies left of 3.333333 and farm 3.5 right of it.

## Understand The Problem

- The range of the throw belongs to the node, so both sides always get a row.
- The random numbers are looked up by node number, and leaves have numbers too.
- A fall of 0 is still cut: two columns can be useless alone and perfect together.

> **Note:** No sorting is needed, which is why this forest trains faster than one that tries all cuts. The price is a rougher single tree.

## Coming Up With The Solution

### Example 1: three farms, one column

Rain 2, 4, 8 with yields 10, 20, 60. With 0.5000001 the cut is near 2 + 0.5 · 6 = 5, so 2 and 4 go left. That node reads row 1 of the numbers: 0.25 gives a cut near 2.5. The leaves are 60, 10 and 20, and a farm with rain 3 gets 20.

**Why this example?** The second cut uses the range 2 to 4 of its node; with the range 2 to 8 it would fall on 3.5, and the farm with rain 3 would get 10.

### Brute force

Split lists of rows for each column and compute all variances in plain Python. For 20000 rows, 5 columns, 96 trees and 4 levels that is over 38 million row visits, several times over.

### Optimal

Keep the nodes in a list and append children at its end: the place in the list is the number. In a node, one comparison of its rows with the `d` cuts gives a table of true and false. Its column sums are the left counts, and the yields times the table are the left sums. The fall is $(S_l^2/n_l + S_r^2/n_r - S^2/n)/n$. Go through the columns in order and change only for a clearly larger fall.

## Writing The Solution

Read the input, call `thrown_guess`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(B · (n + q) · d · depth) and the extra space is O(n · depth + K).

Common mistake: Growing with recursion, left side first. The trees look right, but the nodes read the wrong random numbers.

**Let luck place the cuts, let the data choose among them, and let the mean remove the luck.**
