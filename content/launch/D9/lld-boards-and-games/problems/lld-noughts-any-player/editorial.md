## Problem

**Run a board game whose players can be anybody and can change in the middle.**

```text
Input              Output
6                  ok ok ok ok win over
game a 3 3 2 x o   oo. xxx ...
near a x 4         x
near a o 0
play a 6
show a
winner a
```

`x` goes to 4, 3 and 5, always the empty cell nearest to 4, and that is the middle row. The last step only reports that the game is over.

## Understand The Problem

- A player answers one question: which cell do you want? It never writes on the board.
- The game holds the board, the turn and the rules, and is the only one that says `refused`.
- A map from mark to player makes `seat` a single line.

> **Note:** The turn follows from the number of good moves, so a refused wish cannot shift it.

## Coming Up With The Solution

### Example 1: a draw in a small tournament

On a board of size 2 with `need` 2, `x` wants 0 and gets it. `o` wants 0 as well and is refused. It is still the turn of `o`, whose next wish 3 is good. Then `x` takes 1 and wins with the top row.

**Why this example?** The refusal in the middle shows that only a good move counts as a turn.

### Brute force

Put every kind of player into `step` with an `if`, and search the whole board for a line after each move. Each new player opens the game again, and the program's own players can never sit down.

### Optimal

`Game` asks the player on the turn through `choose` and passes a new list. It checks the number, sets the mark and looks at the four lines through that cell, to both sides. `Nearest` knows nothing of turns or lines, and `Game` nothing of how a choice is made. So each can change alone.

```text
     «interface»                      Game
       Player  <------------- cells, marks, turn, winner
    choose(cells)  one a mark seat(mark, player)
     ^     ^    ^             step, turn, winner, rows
     |     |    |
  Nearest  |  Scribbler (the program's)
         Script (the program's)
```

## Writing The Solution

Make one `Game`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(size^2) for a step and the extra space is O(size^2).

Common mistake: Passing the real list of cells to the player. It works with polite players. The first one that tries something out on the list fills your board.

**Let players wish, let the game decide.**
