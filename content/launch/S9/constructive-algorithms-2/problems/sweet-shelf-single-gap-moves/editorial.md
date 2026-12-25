## Problem

**Use the single empty place to put every box home with the fewest moves.**

```text
Input       Output
5           6
2 1 4 3 0   1 2 5 3 4 5
```

Two pairs are swapped and the gap is already at place 5, so each pair costs 3 moves, 6 in all.

## Understand The Problem

- `0` is the empty place.
- A move is written as the place you take the box from.
- Only the length of the list must be smallest.

> **Note:** Place i sends its box to the home of that box. These arrows split the places into loops, and the empty place counts as the home-n item.

## Coming Up With The Solution

### Example 1: a loop through the gap

Take `0 1 2` with n = 3. Box 1 belongs in the gap, so bring it from place 2. The gap is now at place 2, so bring box 2 from place 3. Two moves, and the shelf is tidy.

**Why this example?** A loop that already holds the gap never needs an extra move.

### Brute force

Search all arrangements breadth first. It gives the true minimum but there are n! of them.

### Optimal

One move can send at most one box home, so each wrong box needs one move. In a loop without the gap, the first move cannot send any box home, so it costs one extra. Both bounds are reached: while the gap is not at place n, bring the box of that number. Then for each wrong place, park its box in place n and repeat the same rule until the gap is back at n.

## Writing The Solution

Read the input, call `tidyShelf`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sweet-shelf-single-gap-moves-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: freeing place n first. If the gap was inside a long loop, that extra move is wasted.

**Count the forced moves first, then build a plan that uses no others.**
