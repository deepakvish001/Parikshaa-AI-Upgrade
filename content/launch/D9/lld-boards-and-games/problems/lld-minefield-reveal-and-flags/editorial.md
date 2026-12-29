## Problem

**Build a mine game that works with any neighbour rule and tells its watchers what happened.**

```text
Input                   Output
7                       safe
new 3 4 all 2 0 0 2 3   #100
reveal 0 3              #111
show                    ####
flag 0 0                set
around 1 1              safe
state                   won
left                    1
```

Opening 0.3 spreads to 5 more cells. The flag at 0.0 matches the 1 on cell 1.1, so `revealAround` opens the last 4 safe cells. All 10 are open: won, with one flag for two mines.

## Understand The Problem

- The number, the spreading and `revealAround` all use the same neighbours.
- `state` follows from the open cells; flags are only the player's notes.
- `opened` gets the count of the whole call, not one call for each cell.

> **Note:** `near` may name cells outside the board. Drop them in one place.

## Coming Up With The Solution

### Example 1: a row of 5 cells with a flag in the middle

There are no mines and the rule is `Sides`. Cell 0.2 has a flag. Opening 0.0 also opens 0.1, and the flag stops the spreading there. Without the flag, `revealAround` on 0.1 finds number 0, no flags and one closed cell, so it opens the last 3 cells and wins.

**Why this example?** It shows that spreading and `revealAround` are the same work from other starting cells.

### Brute force

Write the 8 directions into each method and print from inside the loop. The program's `Jumps` cannot be used, and its watcher sees a half changed board.

### Optimal

`MineBoard` holds a `Neighbours` and never asks which one. Both ways of opening hand their cells to `openFrom`, which opens them with a list of waiting cells. When it is done, `tell` speaks to the watchers, first `opened`, then `ended`.

```text
  «interface»                                   «interface»
  Neighbours <--- 1 --- MineBoard --- 0..* ---> Watcher
  near(row, col)        reveal, flag            opened(cells)
   ^     ^     ^        revealAround, state     ended(state)
   |     |     |        minesLeft, show             ^
   |     |     |        addWatcher                  |
   |   Sides   |                                  Diary
AllAround    Jumps                           (the program's)
        (the program's)
```

## Writing The Solution

Make one `MineBoard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rows · cols) for a call that opens cells and the extra space is O(rows · cols).

Common mistake: Telling a watcher in the middle of the work. It asks for the state and hears `playing` although the same call wins or loses the game.

**Finish the change first, then tell the others.**
