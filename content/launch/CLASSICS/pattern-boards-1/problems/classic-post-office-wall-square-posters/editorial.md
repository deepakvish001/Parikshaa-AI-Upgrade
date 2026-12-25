## Problem

**Find the fewest square posters that cover each wall exactly.**

```text
Input   Output
1       3
2 3
```

A side 2 poster covers four of the six cells. The last two cells need one poster of side 1 each, so three in all.

## Understand The Problem

- Every poster is a square with a whole side.
- Posters may differ in size.
- The layout does not have to be reachable by straight cuts across the whole wall.

> **Note:** The sides are small, which is why a careful search is enough.

## Coming Up With The Solution

### Example 1: a wall where the obvious choice wins

Take a 3 by 5 wall. A side 3 poster covers three columns. The remaining 3 by 2 part takes one side 2 poster and two side 1 posters, so four in all. The search tries the side 2 and side 1 starts too, and none of them beats four.

**Why this example?** It shows that the first full layout gives a bound that cuts later branches.

### Brute force

Remember every set of filled cells and try every square at the first empty cell. It is correct, but the number of sets grows as two to the number of cells, so only tiny walls work.

### Optimal

Store only the filled height of each column. The lowest gap, the leftmost one if several, must be covered by the corner of some square, so try each side that fits, largest first. A good layout is found early. After that, stop every branch where one more poster would already reach the best count.

## Writing The Solution

Read the input, call `fewestPosters`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-post-office-wall-squar-run]]

The time complexity is exponential in the worst case, tiny for sides up to 14 and the extra space is O(m).

Common mistake: always taking the biggest square, or cutting the wall by straight lines. An 11 by 13 wall needs 6 posters, and no straight cut layout reaches it.

**Fill one fixed gap, and prune by the best found.**
