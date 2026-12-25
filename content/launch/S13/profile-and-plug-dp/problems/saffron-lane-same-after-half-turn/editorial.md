## Problem

**Count the closed lanes that use every view point, avoid every pump and look the same after half a turn.**

```text
Input   Output
4 3     2
..*
...
...
...
```

The top right plot must be used. Of the four symmetric loops of this field, only the outer ring and the loop without the corners `(0, 0)` and `(3, 2)` use it.

## Understand The Problem

- The turn sends `(i, j)` to `(r - 1 - i, c - 1 - j)`, so the upper half decides the lower half.
- A plot of the upper half carries two signs: its own and its partner's.
- The lane must be one loop, not several.

> **Note:** The lane has to cross the middle. A loop only in the upper half would bring its copy with it.

## Coming Up With The Solution

### Example 1: four open ends at the middle

Take 4 columns, and let the upper half end with pieces 0-1 and 2-3. The turned pairs are 3-2 and 1-0. From end 0 we go to 1, down, and back to 0 after two ends: two loops. With pieces 0-3 and 1-2 the same happens, so this state also counts nothing.

**Why this example?** All ends fit in both cases, and still no single lane appears.

### Brute force

Walk all closed loops and test each one. An 8 by 8 field already has far too many loops.

### Optimal

Go over the plots of the upper `r / 2` rows. Keep the open ends of the pieces as brackets: 1 opens, 2 closes the same piece. A plot starts a piece, carries an end on, or joins two pieces; it never closes a loop. At the middle, end `j` of the upper half stands for end `c - 1 - j` of the lower half. Glue the ends and walk around: the state counts if the walk meets all of them. For odd `r`, the middle row lies between the halves: go through it from the left, and each single end walks right to the next single end.

## Writing The Solution

Read the input, call `countLanes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:saffron-lane-same-after-half-t-run]]

The time complexity is O(r · c · S), S ≤ 835 states and the extra space is O(S).

Common mistake: checking only that the ends fit. Then two loops that change places count as one lane.

**With a symmetry, solve one half and glue it to its own image.**
