## Problem

**Return the k-th smallest weight in the register.**

```text
Input    Output
6        50
50 2 3
30 4 5
70 6 0
20 0 0
40 0 0
60 0 0
4
```

The weights in rising order are 20, 30, 40, 50, 60, 70, so the fourth is 50.

## Understand The Problem

- Left is lighter and right is heavier, below every entry.
- `k = 1` means the lightest packet.
- Entry numbers say nothing about weight.

> **Note:** A walk of left, entry, right visits the weights in rising order, so no sorting is needed.

## Coming Up With The Solution

### Example 1: a small register

Take 8 with 3 on the left and 12 on the right, and k = 2. Push 8, then 3. Pop 3: one more to go. Pop 8: zero to go, so the answer is 8.

**Why this example?** It shows the climb back from the left side to the entry above.

### Brute force

Collect all weights, sort them and take position k. It is correct but ignores the order the tree already has.

### Optimal

Push entries while going left. Pop one, lower k, and return its weight when k becomes 0. Otherwise move to its right child and repeat. A stack of your own avoids deep recursion in a thin tree.

## Writing The Solution

Read the input, call `kthWeight`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:seed-register-kth-lightest-pac-run]]

The time complexity is O(h + k), h is the height of the tree and the extra space is O(h).

Common mistake: counting entries while going down, which counts them from the top instead of from the lightest.

**Inorder of a search tree is the sorted list.**
