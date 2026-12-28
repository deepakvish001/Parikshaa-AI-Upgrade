## Problem

**Join a slanted mount and many turns into one rotation, use it on the points, and write it as one quaternion.**

```text
Input     Output
1         0.00000000 0.00000000 1.00000000
2 1       0.50000000 0.50000000 -0.50000000 0.50000000
1 0 0 1
1 1 0 0
1 0 0
0 1 0
0 0 1
1 0 0
```

The point (1, 0, 0) goes to (0, 1, 0) and then to (0, 0, 1). The single quaternion is (0.5, 0.5, -0.5, 0.5).

## Understand The Problem

- A quaternion may have any length from 0.1 to 20; only its direction matters.
- The mount acts first, and later turns multiply from the left.
- With no turns the answer is the mount's own quaternion.

> **Note:** A quaternion and its negative make the same turn, so the sign rule is needed to have one answer.

## Coming Up With The Solution

### Example 1: a half turn about the up axis

The matrix has the diagonal -1, -1, 1. The squares are 4w² = 1 - 1 - 1 + 1 = 0, 4x² = 0, 4y² = 0 and 4z² = 1 + 1 + 1 + 1 = 4. The largest is z = 1. The other products are 0, so the quaternion is (0, 0, 0, 1).

**Why this example?** Here w is 0, and the well-known formula that divides by w breaks.

### Brute force

Turning every point by every quaternion costs k times n steps. With 2000 turns and 8000 points that is 16 million cross products, slow in plain Python.

### Optimal

Write each turn as a matrix: its columns are the turned unit vectors. Multiply them, the newest on the left, and use the one result on all points. For the way back, build the four squares from the diagonal. They add up to 4, so one of them is at least 1. Divide its row of products by twice its root, then apply the sign rule.

## Writing The Solution

Read the input, call `drone_after_turns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k + n) and the extra space is O(n).

Common mistake: Dividing by w always. It works on random turns and gives noise near half turns.

**Choose the largest of the four numbers first, then divide by it.**
