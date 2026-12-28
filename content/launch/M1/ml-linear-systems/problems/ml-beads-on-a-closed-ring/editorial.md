## Problem

**Find how far to turn each bead of a closed ring so that every spot changes as wanted, for several photos.**

```text
Input          Output
1              1.000000 0.000000
3 2            2.000000 1.000000
1 4 1 9 0      3.000000 -1.000000
0 3 2 12 1
2 -5 1 -10 7
```

The first bead's row reaches back to bead 2 and the last bead's row reaches on to bead 0; with 1, 2, 3 all three sums fit.

## Understand The Problem

- `left[0]` and `right[n - 1]` are the only numbers that close the ring.
- On a ring of two beads, both neighbours are one bead.
- The same ring serves all photos of a case.

> **Note:** The same step updates a solved system when one row of data comes in, as in online least squares.

## Coming Up With The Solution

### Example 1: closing a string by hand

Say the open string gives y = (4, 2) at the first and last bead, the fixed column gives z = (1, 0.5), and v picks out the first bead plus twice the last. Then v on y is 8, v on z is 2, so s = 8 / (1 + 2) = 8 / 3. The first bead is 4 - 8 / 3 = 4 / 3 and the last is 2 - 4 / 3 = 2 / 3.

**Why this example?** Two numbers at the ends decide the correction for the whole ring.

### Brute force

Clear the full table. With 40000 beads it has 1.6 billion places and does not fit into memory.

### Optimal

Call the open band T and write the ring as T + u v^T. Here u has g on top and `right[n - 1]` at the bottom, and v has 1 on top and `left[0] / g` at the bottom. The product also touches both ends of the diagonal, so take that off T first. With g = -mid[0] nothing cancels there. Solve T for F and u together, then subtract s times z.

## Writing The Solution

Read the input, call `ring_levels`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n k) and the extra space is O(n k).

Common mistake: Putting the corners into u and v and leaving the diagonal of T as it was. The ring solved is then a different one.

**When a problem is an easy one plus one column times one row, solve the easy one twice.**
