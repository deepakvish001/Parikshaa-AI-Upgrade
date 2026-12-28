## Problem

**Find how far to turn each peg so that every string moves by exactly its target, for all tunes.**

```text
Input   Output
1       0.500000
3 1     2.000000
2 1 3   3.000000
0 4 2
0 0 5
12
14
15
```

Peg 2 must turn 15 / 5 = 3. That leaves 8 for string 1, so peg 1 turns 2, and 1 for string 0, so peg 0 turns 0.5.

## Understand The Problem

- Row `i` of `U` is about string `i`, column `j` is about peg `j`.
- Numbers below the diagonal are notes and must never be read.
- Each column of `B` is a separate tune, and `X` has the same shape as `B`.

> **Note:** The last string listens to one peg only. That is the open door of the whole table.

## Coming Up With The Solution

### Example 1: two strings

Let the rows of `U` be 3, 2 and 0, 5, and the targets 16 and 10. The last row says 5 times the turn is 10, so peg 1 turns 2. It already moves string 0 by 4. String 0 still needs 12, so peg 0 turns 12 / 3 = 4.

**Why this example?** It shows both moves: take off the known pull, then divide.

### Brute force

Solve one tune after the other with loops over every number. For 200 strings and 200 tunes that is about 4 million slow Python steps.

### Optimal

Go from the last row to the first. When row `i` is reached, all rows of `X` below it are ready. The part of row `i` of `U` after the diagonal, times those rows, is the pull for every tune at once. Take it off row `i` of `B` and divide by the diagonal number.

## Writing The Solution

Read the input, call `peg_turns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2 k) and the extra space is O(n k).

Common mistake: Giving the whole table to a general solver. It reads the pencil notes too, and the answer is wrong without any error message.

**Start where only one unknown is left, and carry what you know upwards.**
