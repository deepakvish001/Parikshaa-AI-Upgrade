## Problem

**How do you change a dictionary so that its key order follows the rules of the board?**

```text
Input        Output
4            asha=5 om=3
set asha 5
set om 3
drop uma
show
```

`asha` and `om` are added in that order. `uma` was never added, so the drop changes nothing and the board shows `asha=5 om=3`.

## Understand The Problem

- Only a new name, or `last`, puts a name at the end.
- A `drop` or `last` for a missing name must not stop the program.

> **Note:** printing the board needs both the key and the value, which `items()` gives together.

## Coming Up With The Solution

### Example 1: update, then move

Start with `{"ram": 1, "lata": 2}`. `set ram 8` writes to an existing key, giving `ram=8 lata=2`. `last ram` pops 8 out, leaving `lata=2`, then stores `ram` again, giving `lata=2 ram=8`.

**Why this example?** it shows that writing and moving are two different actions.

### Brute force

Keep one list of names and one of points and shift items by hand. It is correct, but you must keep two lists in step, and every mistake there gives wrong points to a name.

### Optimal

A dictionary keeps keys in insertion order. `board[name] = value` on an existing key changes only the value. `board.pop(name, None)` removes it and stays quiet when it is missing. `board[name] = board.pop(name)` removes and inserts again, so the name moves to the end; check `name in board` first. The lines come from `for name, points in board.items()`.

## Writing The Solution

Read the input, call `apply_change, board_lines`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * k) and the extra space is O(k).

Common mistake: writing `board[name] = board[name]` and expecting the name to move.

**Update stays, re-insert goes to the back.**
