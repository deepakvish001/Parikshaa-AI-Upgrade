## Problem

**Open the board for pieces it does not know, and make every move reversible.**

```text
Input                      Output
12                         yes
board 4                    yes
place 0 0 white camel      yes
place 0 1 black horse      took
place 3 0 black elephant   e
move 0 0 3 0               .h../..../..../C...
taken white                yes
show                       Ch../..../..../e...
undo                       yes
show                       e
redo                       ok
taken white
move 0 1 2 0
```

The camel at the top leaps over two squares and takes the elephant. Undo must bring back two pieces, the turn and the list of taken pieces.

## Understand The Problem

- The old board holds the rules of all kinds, so each new kind opens `move` again.
- `after` gives the piece that stands on the target. A camel that has leapt is another object than a fresh one.
- A refused move leaves no trace, not even in redo.

> **Note:** The turn is not stored: an even number of moves means white.

## Coming Up With The Solution

### Example 1: two camels

White's camel A leaps and becomes A2. The move keeps A and A2. Undo puts A back, and A never learned of any leap. Redo puts A2 there again.

**Why this example?** It shows that nothing has to be repaired inside a piece.

### Brute force

One more `if` for the camel, a set of camels that have leapt, and a copy of the grid for each move. The copy forgets the set, and the runner's breath has no place at all.

### Optimal

Move each rule into its own class behind `reaches`. The pieces never change. `Move` holds both squares, the piece before, the piece after and the taken one, so undo and redo are two short methods for any piece, also one written next year.

```text
  «interface» Squares <------------ «interface» Piece
     isFree(row, col)    asks       letter, reaches, after
          ^                            ^       ^       ^
          |                            |       |       |
        Board -----------------> Elephant    Camel   Runner
        move, undo, redo  0..*   Horse               (the program's)
          |
          | owns 0..*  (done, undone)
          v
        Move: from, to, piece before, piece after, taken
```

## Writing The Solution

Make one `Board`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(size) for a move, O(1) for undo and redo and the extra space is O(moves).

Common mistake: A `leapt` field that the camel sets on itself. Undo then puts back the same object, with the leap already spent.

**When objects do not change, going back means only putting the old one back.**
