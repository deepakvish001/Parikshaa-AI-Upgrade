## Problem

**Build a board on which every piece, also one you have not seen, lists its own moves.**

```text
Input            Output
7                yes
board 3 4        yes
cart red 2 1 1   1:2 1:3 2:1 3:1
frog blue 1 3    1:1 3:3
moves 1 1        yes
moves 1 3        red
move 1 1 1 3
at 1 3
```

The cart finds four cells and the frog two. The board accepts the cart's move because the cart itself listed 1:3, and the frog there leaves.

## Understand The Problem

- The board owns the places. A piece does not know where it stands; it is told with each call.
- `canLand` is the one rule that all pieces share, so it lives in the board.
- How far, in which direction and over what: that belongs to the piece.

> **Note:** Two objects ask each other here. The board asks for moves, the piece asks for the state of cells, and both through small methods.

## Coming Up With The Solution

### Example 1: a frog and a cart in one row

In a row of 5 cells a red cart with reach 4 stands on 1 and a red frog on 2. The cart can go nowhere in this row. The frog jumps from 2 to 4. Now the cart is asked again and has one move, to 2, or to 3, but not to 4.

**Why this example?** The same piece gives another answer after the board has changed, so moves may not be stored.

### Brute force

Write `moves` in the board with an `if` for cart, frog and so on, and write the same rules a second time in `move`. Two copies drift apart, and the program's sparrow stands still for ever.

### Optimal

`Board.moves` finds the piece, passes the question on and sorts. `Board.move` asks `moves` and trusts nothing else, so there is one truth about what is allowed. Cart and frog walk with their own steps and call `canLand` and `at`. The board is finished: a new piece needs no line in it.

```text
        «interface»
           Piece <--------------- Board
          side()          0..*    put, at, canLand
  moves(board, row, col)          moves(row, col)
      ^     ^     ^               move(row, col, toRow, toCol)
      |     |     |
    Cart  Frog  Sparrow (the program's)

  Board.moves asks the piece; the piece asks board.canLand and board.at
```

## Writing The Solution

Make one `Board`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k log k) for the k moves of a piece and the extra space is O(rows · cols).

Common mistake: Checking in `move` only that the target is free. The list of moves is right then, and still a cart can fly across the board.

**Let the board know the places and the pieces know the way.**
