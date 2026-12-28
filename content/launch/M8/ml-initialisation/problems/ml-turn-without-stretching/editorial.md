## Problem

**Build a matrix whose directions are at right angles and equally long from a raw matrix, and measure how it stretches one vector.**

```text
Input     Output
2         -1.20000000 1.60000000
2 2 2     1.60000000 1.20000000
-3 1      2.00000000
4 7       -1.00000000 0.50000000 1.00000000
1 1       1.00000000
1 3 1.5
-2 1 2
0 0 3
```

In case 1 the columns become (-0.6, 0.8) and (0.8, 0.6), each times the gain 2. They are at right angles, so every vector, also (1, 1), becomes exactly 2 times as long.

## Understand The Problem

- A tall matrix has perfect columns, a wide one has perfect rows.
- The second rule fixes the order: a vector never uses a later one.
- For a wide matrix the stretch can be anything from 0 to the gain.

> **Note:** Flipping a sign does not change any length, but it does change the weights. Without the rule on signs two machines could give two different starts from one seed.

## Coming Up With The Solution

### Example 1: two vectors in a plane

Take columns (2, 0) and (3, -5) with gain 1. The first gives (1, 0). The second has a share of 3 along it; what is left is (0, -5), so the direction is (0, -1). Its dot product with (3, -5) is 5, which is positive, so it stays.

**Why this example?** A library may return (0, 1) here. That is at right angles too, but the dot product would be -5.

### Brute force

Remove the earlier directions one by one in Python loops. It is right, but on 200 by 150 numbers it runs through millions of single steps.

### Optimal

A tall matrix can be written as Q times R, with orthonormal columns in Q and an upper triangle R. The number on the diagonal of R is exactly the dot product of the new direction and its raw vector. So a negative number there means the direction must be flipped. For a wide matrix, do the same with its transpose and turn the result back.

## Writing The Solution

Read the input, call `turn_only`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k^2 · max(m, n)) and the extra space is O(m · n).

Common mistake: Checking only that the columns are at right angles. A flipped direction and the nearest such matrix both pass that check and are still other weights.

**Right angles keep the lengths, the signs on the diagonal keep the answer unique.**
