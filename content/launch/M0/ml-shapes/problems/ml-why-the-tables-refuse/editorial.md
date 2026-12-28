## Problem

**From two shapes alone, tell the shape of the result or every pair of axes that does not match.**

```text
Input           Output
3               fits 5 7
matmul          fits 8 4
2 5 3           clash 1 0
2 3 7
concatenate 0
2 6 4
2 2 4
matmul
2 5 3
2 5 3
```

(5, 3) with (3, 7) fits because 3 meets 3. Two tables of shape (5, 3) do not multiply, though they look alike: 3 meets 5.

## Understand The Problem

- In a product only the inner two sizes are compared.
- In joining, the joined axis is the only free one.
- Different numbers of axes give `clash` with no pairs.

> **Note:** Real shape errors say the same thing in fewer words. NumPy often names only the first mismatch, so after one repair a second error may come.

## Coming Up With The Solution

### Example 1: two photo lists

Join (2, 3, 4) and (2, 5, 9) along axis -1. There are 3 axes, so -1 is axis 2, and 4 against 9 does not matter. Axis 0 has 2 and 2: equal. Axis 1 has 3 and 5: a clash. The answer is the single pair (1, 1).

**Why this example?** It has a negative axis, one equal place and one clash, so each rule is used once.

### Brute force

Walk over the places one by one and note each difference. A shape has at most 8 axes, so the plain way is already fast.

### Optimal

Decide first which pairs must be equal. For `matmul` that is one pair. For `concatenate` make the axis positive with a remainder, then compare all other places. If nothing differs, copy the first shape and add the two sizes on the joined axis.

## Writing The Solution

Read the input, call `check_shapes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) and the extra space is O(k).

Common mistake: Comparing `-1` with places counted from 0. No place is equal to -1, so the joined axis is checked too and a good join is refused.

**Read a shape error as a question: which two sizes should have been the same?**
