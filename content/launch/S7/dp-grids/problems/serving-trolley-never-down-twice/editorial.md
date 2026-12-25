## Problem

**Count the right-and-down routes on the floor that never go down twice in a row.**

```text
Input   Output
3 3     3
```

On a 3 by 3 floor there are two downs and two rights. Of the six orders, only DRDR, DRRD and RDRD keep the downs apart.

## Understand The Problem

- There are `n - 1` down moves and `m - 1` right moves in every route.
- Only down is limited.
- The start has no move before it.

> **Note:** The same tile allows different next moves depending on how you came.

## Coming Up With The Solution

### Example 1: a small floor

On a 2 by 2 floor, the top row gets right counts 1 and 1. The tile below the start gets down count 1. The last tile gets right 1 from the left and down 1 from above, so 2.

**Why this example?** It shows the two counts meeting in one tile.

### Brute force

Walk every route and block a down after a down. The number of routes grows without limit for 700 rows and columns.

### Optimal

Keep two counts per tile. Arriving by right takes both counts of the left tile. Arriving by down takes only the right count of the tile above. One array of each per row is enough: copy `across` into `down` before you overwrite it. Take remainders as you add.

## Writing The Solution

Read the input, call `trolleyRoutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:serving-trolley-never-down-twi-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: keeping only one count per tile, which cannot know whether the last move was down.

**When a rule depends on the last move, put the last move in the state.**
