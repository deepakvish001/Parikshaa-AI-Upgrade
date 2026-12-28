## Problem

**Find out whether the table only stretches, shrinks or reverses the arrow, and by which number.**

```text
Input   Output
3       yes 2.000000
2       no
3 1     no
0 2
1 -1
2
3 1
0 2
1 1
2
3 1
0 2
0 0
```

(1, -1) becomes (3 - 1, 0 - 2), so (2, -2), and both places say 2. For (1, 1) the places say 4 and 2, so the arrow has turned.

## Understand The Problem

- A negative number is allowed: the arrow points the other way on the same line.
- The number 0 is allowed: the new arrow is all zeros.
- The arrow of zeros is never allowed, because every number would fit it.

> **Note:** Such an arrow is called an eigenvector, and its number is the eigenvalue.

## Coming Up With The Solution

### Example 1: one more pull

Table rows 2, 1 and 1, 2, arrow (3, 3). The new arrow is (9, 9). The first place says 9 / 3, so 3, and the second place agrees. The answer is yes, 3.

**Why this example?** It shows that the length of the arrow does not matter, only its line.

### Brute force

Write new over old in every place as an exact fraction and see that all of them are the same.

### Optimal

One product gives the new arrow. Take the place where the old arrow is largest in size, so the division is safe. The ratio there is the only possible number. Multiply the old arrow by it and compare every place with the new arrow, zero places included.

## Writing The Solution

Read the input, call `keeps_line`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2) and the extra space is O(n).

Common mistake: Dividing by the first place without a look. It may be 0 although the arrow is fine.

**One place suggests the number; all places must agree.**
