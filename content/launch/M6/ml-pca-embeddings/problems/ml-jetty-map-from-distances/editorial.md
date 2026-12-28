## Problem

**Draw points on paper from a table of times between them, and say how badly the map fits at worst.**

```text
Input      Output
1          4.000000 3.000000
4          -4.000000 3.000000
0 8 10 6   -4.000000 -3.000000
8 0 6 10   4.000000 -3.000000
10 6 0 8   0.000000
6 10 8 0
```

The rectangle has sides 8 and 6. Its centre is at 0, so the corners are at 4 or -4 and 3 or -3. The eigenvalues are 4 · 16 = 64 and 4 · 9 = 36.

## Understand The Problem

- The map is centred: every column adds up to 0.
- Distances do not know left from right, which is why a sign rule is needed.
- The worst error is 0 only when a flat map really exists.

> **Note:** Eigenvalues that are truly negative mean that the table breaks the rules of distance, as when weeds slow the direct way.

## Coming Up With The Solution

### Example 1: three jetties in a row

Jetties stand at 0, 2 and 4. The squares are 0, 4, 16 in row 1 and 4, 0, 4 in row 2. The row averages are 20/3, 8/3, 20/3 and the whole average is 16/3. Then B for jetty 1 with itself is -1/2 · (0 - 40/3 + 16/3) = 4, which is (-2) · (-2).

**Why this example?** It shows that B holds products of centred positions, without anybody knowing the positions.

### Brute force

Centre with loops and turn axes pair by pair. For 300 jetties each round has about 45,000 pairs with 900 changes of numbers, far too slow in Python.

### Optimal

For centred points, the squared distance is the two squared lengths less twice the dot product. Row and column averages carry exactly the squared lengths, so removing them leaves the dot products B. An eigenvector times the root of its eigenvalue gives back one coordinate. The two largest keep most of the shape. Treat values up to `1e-6` as 0 before taking the root.

## Writing The Solution

Read the input, call `draw_map`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^3) and the extra space is O(n^2).

Common mistake: Trusting the second eigenvalue on a straight line. It may be a tiny negative number, and its root is nan.

**Squared distances, once centred, are dot products, and dot products give a map.**
