## Problem

**Deal whole houses into `k` piles by the office's rules and report the pile of each row and the size of each pile.**

```text
Input                 Output
2                     0 1 1 0 1 0 0 1 1 0
10 2                  5 5
5 2 9 5 2 4 5 9 2 7   3 1
1 0 1 1 0 1 0 0 0 0   0 0 1 2
4 3                   2 1 1
8 8 1 6               0 0 0
0 0 0 0
```

Houses 5 and 2 fill both piles up to 3 rows. House 9 takes pile 1, because pile 0 already has 2 late rows.

## Understand The Problem

- The line of houses is fixed before the dealing and never changes.
- A pile is judged by its rows, not by its number of houses.
- Late rows only break ties. They never beat a pile with fewer rows.

> **Note:** The largest houses go first because small ones can still fill the holes later. A large house at the end would stand out of its pile.

## Coming Up With The Solution

### Example 1: four houses, two piles

Houses A, B, C, D have 5, 4, 2, 2 rows and no late row, `k` is 2. A goes to pile 0 (5 rows), B to pile 1 (4 rows). C goes to pile 1, now 6. D goes to pile 0, now 7. The piles hold 7 and 6 rows.

**Why this example?** It shows that the next pile depends on the rows so far and not on taking turns.

### Brute force

Search the next house, its rows and its pile from the start each time. With 50,000 houses and 50,000 rows that is over a billion steps.

### Optimal

Turn the house numbers into 0, 1, 2 and count rows and late rows per house in one pass. Sort with the keys minus rows, minus late rows, number. Now keep a heap of triples (rows, late rows, pile number). Triples are compared from left to right, exactly as the rules say, so the top is the right pile. Replace the top by the same pile with the house added. In the end, index the piles of the houses by the house of each row.

## Writing The Solution

Read the input, call `deal_houses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Giving the houses out in turns, 0, 1, 2, 0, 1, 2. One very large house then makes its pile far too heavy.

**Largest first, into the emptiest pile.**
