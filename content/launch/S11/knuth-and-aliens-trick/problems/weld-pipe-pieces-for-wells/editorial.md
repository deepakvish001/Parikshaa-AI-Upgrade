## Problem

**Split a row of pipe pieces into m strings and weld each at the least total cost.**

```text
Input     Output
4 2       12
4 1 3 6
```

The strings are 4 1 3 and 6. The single piece 6 costs nothing, and 4 1 3 costs 4 for one weld and 8 for the next.

## Understand The Problem

- A string is a block of neighbouring pieces.
- A weld costs the length of the new part, so long pieces welded early are paid again and again.
- With `m = n` nothing is welded.

> **Note:** The cut points and the welding order are chosen together.

## Coming Up With The Solution

### Example 1: five pieces into two strings

Take lengths 2, 2, 8, 1, 1 and two strings. Cut after the second piece. The first string costs 4. The second welds 1 and 1 for 2, then adds 8 for 10. The total is 16.

**Why this example?** It shows that the best cut need not give equal strings.

### Brute force

Solve every block in every way and try every last cut for every count. With 1200 pieces that is hundreds of millions of steps.

### Optimal

First, for each block, find the cheapest welding with one interval table. The best last weld of i..j lies between those of i..j-1 and i+1..j, so this is O(n^2). Then `best[t][j]` is the cheapest way to make t strings from the first j pieces. The block costs keep the same good property, so the best last cut of (t, j) lies between the cuts of (t-1, j) and (t, j+1). Fill j from high to low. All searches together take O(n^2).

## Writing The Solution

Read the input, call `leastWelding`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:weld-pipe-pieces-for-wells-run]]

The time complexity is O(n^2) and the extra space is O(n^2).

Common mistake: welding the cheapest neighbours until m parts are left. It is often not optimal.

**A table that satisfies the quadrangle inequality can be the cost of a second table that also does.**
