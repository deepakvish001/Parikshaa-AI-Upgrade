## Problem

**Cover a room with one pillar by two-square planks so that exactly h of them lie flat.**

```text
Input       Output
1           ||--|||
5 7 6 2 4   |||#|||
            --|----
            |||||--
            |||||--
```

The 5 by 7 room has 17 planks. With the pillar in row 2, column 4, the flat ones can be 4, 6, ..., 14, and 6 is asked.

## Understand The Problem

- The pillar leaves `n·m − 1` squares, two for each plank.
- `h` counts only flat planks.
- Both too many and too few flat planks can be impossible.

> **Note:** The bounds depend on whether the pillar is in an odd or an even row.

## Coming Up With The Solution

### Example 1: a three by five room

Take n = 3, m = 5, pillar at row 1, column 1, and h = 2. The pillar row holds 2 flat planks: its other 4 squares. Rows 2 and 3 form one standing plank in column 1 and two 2 by 2 squares. That gives 6 flat planks. To get 2 we turn both squares into standing planks. The row and column bounds are 2 and 6, so 2, 4 and 6 are all possible.

**Why this example?** It reaches the lower bound, where every square that can turn has turned.

### Brute force

Try every way of laying planks. The number of ways grows exponentially.

### Optimal

The room is covered only if n and m are odd and the pillar has the colour of the corner, so r + c is even. A row of odd length without the pillar needs an odd number of squares under standing planks. Counting this row by row, the fewest standing planks are (n−1)/2 for an odd r and (n+1)/2 for an even r. Columns give the fewest flat planks the same way. The count of standing planks keeps its parity. For an odd r, fill the pillar row flat and every other pair of rows with one standing plank in column 1 and 2 by 2 squares. For an even r, put a wheel of four planks in the 3 by 3 around the pillar, 3 by 2 blocks beside it, and row pairs elsewhere. Turning one square changes h by 2, and turning all reaches the lower bound.

## Writing The Solution

Read the input, call `layPlanks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:flat-and-standing-planks-exact-run]]

The time complexity is O(n·m) and the extra space is O(n·m).

Common mistake: using the same bounds for every pillar position.

**Prove the two ends by rows and columns, then walk between them with small flips.**
