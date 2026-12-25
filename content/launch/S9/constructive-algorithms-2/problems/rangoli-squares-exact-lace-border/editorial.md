## Problem

**Choose `k` connected squares whose border has length exactly `p`.**

```text
Input   Output
7 12    YES
        1 1
        1 2
        1 3
        1 4
        2 1
        2 2
        2 3
```

Rows of 4 and 3 squares fit in a box of 2 by 4. The border of the shape equals the border of the box, 12.

## Understand The Problem

- A side shared by two coloured squares gets no lace.
- The border is `4k` minus 2 for every shared side, so it is always even.
- Any valid shape is accepted.

> **Note:** A single line of squares gives the longest border, `2k + 2`.

## Coming Up With The Solution

### Example 1: six squares, border 12

With `k = 6` and `p = 12`, half is 6. Take 2 rows and 4 columns: row 1 has 4 squares, column 1 adds 1, and one more square goes to row 2. The border is 2 · (2 + 4) = 12.

**Why this example?** The box is not full, yet the border equals the border of the whole box.

### Brute force

Grow every connected shape of `k` squares and measure its border. The number of shapes grows by about 4 times with each square.

### Optimal

Keep every square connected upwards and leftwards to the first row and first column. In such a shape every row and every column is one unbroken run, so the border is `2 · (rows + columns)`. So let `half = p/2 = a + b`. We need `a · b ≥ k` (the squares fit) and `a + b − 1 ≤ k` (row and column can be drawn). Find the first such `a`, draw them, and pour the other squares row by row. If `p` is odd, `half > k + 1`, or no `a` works, the answer is `NO`: no shape can have a shorter border than the best box.

## Writing The Solution

Read the input, call `rangoliShape`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rangoli-squares-exact-lace-bor-run]]

The time complexity is O(k) and the extra space is O(k).

Common mistake: taking the full square as the shortest border. For `k = 5` a 2 by 3 box gives 10, while the square bound says 12.

**Fix the box first; filling inside it costs no lace.**
