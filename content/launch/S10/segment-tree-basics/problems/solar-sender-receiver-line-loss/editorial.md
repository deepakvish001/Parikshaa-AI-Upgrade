## Problem

**In a range of houses, find the most valuable deal from a sender to a later receiver, while prices change.**

```text
Input     Output
4 3 2     11
9 1 4 0   3
0 2 3 8
2 1 4 0
1 4 0 1
2 2 4 0
```

House 1 sends 9 and house 4 receives 8. Three spans lose 6 units, which leaves 11.

## Understand The Problem

- A type 1 event changes both prices of one house.
- A type 2 event is limited to houses `l` to `r`, with sender before receiver.
- The loss is `c` for every span, so it grows with the distance.

> **Note:** The loss ties `i` and `j` together. We first pull them apart, and then merge halves.

## Coming Up With The Solution

### Example 1: four houses

Take `c = 1`, send prices 6, 1, 7, 2 and receive prices 0, 5, 1, 4. Sender terms `s + i` are 7, 3, 10, 6 with i from 1. Receiver terms `w - j` are -1, 3, -2, 0. The best pair with i before j is 10 from house 3 and 0 from house 4, or 7 from house 1 and 3 from house 2. Both give 10.

**Why this example?** The two largest terms are not in the right order, so order matters.

### Brute force

Try all pairs for every question. A range of 20000 houses has about 200 million pairs, for each of many questions.

### Optimal

Write the value as `(s[i] + c*i) + (w[j] - c*j)`. In a node made of a left and a right half, the best deal is inside the left half, inside the right half, or it starts left and ends right. In the last case take the largest sender term on the left and the largest receiver term on the right. So a node needs three numbers. For a question, take the nodes that cover the range in left to right order and merge them with the same rule. A change updates one leaf and its parents.

## Writing The Solution

Read the input, call `bestDeals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:solar-sender-receiver-line-los-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: adding the nodes of the right side in the wrong order. The merge is not symmetric.

**Split the formula into an i part and a j part, and the merge becomes easy.**
