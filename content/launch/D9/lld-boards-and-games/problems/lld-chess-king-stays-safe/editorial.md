## Problem

**Let pieces move by their own rules, but never so that the mover's king is under attack.**

```text
Input                  Output
8                      placed
new 4                  placed
place king white 0 0   king-open
place rook black 3 1   1.0
move white 0 0 0 1     safe
moves 0 0              moved
state white            check
move black 3 1 3 0
state white
```

The rook at 3.1 covers all of column 1. The king therefore has one square left, 1.0. After the rook goes to column 0, the king is in check.

## Understand The Problem

- `reaches` answers only for the shape of a move and the squares between.
- The board knows who stands where, so it checks sides, kings and safety.
- `movesFrom`, `state` and `move` must agree, so they share the same two tests.

> **Note:** A piece that may not move itself still attacks: `underAttack` asks `reaches`, not `move`.

## Coming Up With The Solution

### Example 1: a rook that shields its king

White has a king at 0.0 and a rook at 0.1; a black rook stands at 0.3. Try the white rook on 1.1: row 0 is now open and the black rook reaches the king. Put it back and answer `king-open`. On 0.2 it still shields, so that move is fine.

**Why this example?** The king did not move at all, and yet the move is refused.

### Brute force

Write the rules of every kind inside `Board`, once for moving and once for attacks. The two copies drift apart, and the program's `Scout` is in neither.

### Optimal

Each piece owns one small rule. `Board` turns it into both a move and an attack. `opensKing` shifts the piece, asks, and restores, so sliders see the changed board through `isEmpty`. New kinds need no change in `Board`.

```text
   «interface» Squares                    Piece (side, isKing)
   isEmpty(row, col) <- - - asks - - -  reaches(squares, ...)
          ^                               ^    ^    ^     ^
          |                               |    |    |     |
        Board ------------ 0..* ------> King Rook Bishop Knight
   place, move,                                 and Scout
   movesFrom, state                             (the program's)
```

## Writing The Solution

Make one `Board`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(p · size) to test one move, p pieces on the board and the extra space is O(p).

Common mistake: Testing the king's new square while he still stands on the old one. He then hides behind himself on a rook's line. The other classic is to restore the mover and lose the taken piece.

**Try the change, look at the result, and leave no trace of the trial.**
