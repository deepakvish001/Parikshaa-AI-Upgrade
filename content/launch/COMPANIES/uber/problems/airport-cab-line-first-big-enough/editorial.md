## Problem

**For each group, find the first cab in the line with enough seats and count the cabs ahead of it.**

```text
Input   Output
3 6     3 2
4 2 6   1 0
R 5     3 1
R 3     -1
J 7
L 4
R 3
R 9
```

Cab 3 is the first with 5 seats and has 2 cabs ahead. Cab 1 goes next, later cab 3 is taken again, and nobody has 9 seats.

## Understand The Problem

- The line order changes: a used cab goes to the back.
- A cab keeps its number for ever, but not its place.
- `-1` means that no cab in the line is large enough.

> **Note:** Moving a cab to the back looks costly, but nothing else needs to move.

## Coming Up With The Solution

### Example 1: two small cabs and one large

Take cabs with seats 2, 8, 3. A group of 3 takes cab 2 with 1 cab ahead, and the line is 1, 3, 2. A group of 3 now takes cab 3 with 1 cab ahead.

**Why this example?** It shows that the same request can give a different cab after the line has moved.

### Brute force

Keep a list, scan from the front and move the cab to the end. With 150000 cabs and 70000 groups it can need billions of steps.

### Optimal

Never shift anyone. A cab that returns gets a new place after all used places, so at most n + q places exist. Store seats (0 for empty) in a segment tree with the maximum and the count of cabs. Walk down: go left if the left maximum is at least g, else add the left count and go right.

## Writing The Solution

Read the input, call `dispatch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:airport-cab-line-first-big-eno-run]]

The time complexity is O((n + q) · log(n + q)) and the extra space is O(n + q).

Common mistake: Using the place index as the number of cabs ahead. Empty places are not cabs.

**If items only leave or go to the end, give them new positions instead of moving the list.**
