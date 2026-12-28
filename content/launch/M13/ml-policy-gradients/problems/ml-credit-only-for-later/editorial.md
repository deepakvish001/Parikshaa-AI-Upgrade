## Problem

**Give every real move the points that come from it on, in its own game, and weigh the log chances with them.**

```text
Input             Output
1                 4.00000000
1 4 0.5           3.00000000
3
2 0 4 4
-1 -0.5 -2 -0.3
```

The three real credits are 3, 2 and 4, so the loss is (3 + 1 + 8) / 3 = 4. The broken program lets the spare 4 in and says 5.67.

## Understand The Problem

- A row is a game, and its length tells where it ends.
- Cells after the end may hold any number, large ones too.
- The mean runs over all real moves together, not game by game.

> **Note:** The mask was in the program, which is why the bug is easy to miss: the loss looked clean, the credits inside it were not.

## Coming Up With The Solution

### Example 1: a game of two moves

Points 1 and 2, then a spare 10; gamma 0.5. The right credits are 2 for the second move and 1 + 0.5 · 2 = 2 for the first. A sweep that starts at the 10 gives 2 + 5 = 7 and 1 + 3.5 = 4.5.

**Why this example?** It shows one spare cell spoiling every move before it.

### Brute force

For each move add the later points with their powers of gamma. A game of 1,000 moves needs 500,000 additions, 40 such games 20 million.

### Optimal

Make a mask of the real cells from the lengths, and a copy of the points with 0 in all other cells. Then go from the last column to the first and keep one running credit a game: own points plus gamma times the credit after it. While the sweep is still in the cells after a game's end, the running credit stays 0, just as it should. The mask is needed once more for the loss and its number of moves.

## Writing The Solution

Read the input, call `race_loss`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(b T) and the extra space is O(b T).

Common mistake: Masking only the product with the log chances. By then the spare numbers have already flowed into the real credits.

**Clean the points before the sum runs, not after.**
