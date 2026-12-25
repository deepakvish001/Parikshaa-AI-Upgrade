## Problem

**How do you take back and repeat orders on a train without rebuilding it?**

```text
Input   Output
6       yes 2 4 7
1 4     yes 2 7 4
1 7     1 7 7
3
4
5
2
```

Coaches 4 and 7 are coupled and rotated to `7 4`. Undo restores `4 7`, redo rotates again, and uncouple removes the rear coach 4.

## Understand The Problem

- Only orders that succeeded are remembered.
- A new successful order empties the redo history; a refused one does not touch it.

> **Note:** every order arrives as a fresh object, so it can keep its own memory.

## Coming Up With The Solution

### Example 1: an uncouple taken back

Couple 2, couple 9, then uncouple. The `Uncouple` object stores 9 and goes on the done stack. Undo pops it, puts 9 back at the rear and moves it to the redo stack. Now couple 5: the train is `2 9 5` and the redo stack is emptied, so a redo answers `no`.

**Why this example?** it shows the memory inside a command and the end of the redo history.

### Brute force

Keep the orders in a list and replay them all after every undo. With 50000 orders and 50000 undos that is more than a billion steps.

### Optimal

Each command knows its own opposite: coupling is removed from the rear, a removed coach is remembered and put back, and a rotation is turned the other way. The controller holds two stacks. `run` pushes a successful command and clears the redo stack; `undo` moves the top of one stack to the other after `revert`; `redo` moves it back after `apply`. Each step costs constant time.

## Writing The Solution

Make one `Controller`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: clearing the redo stack before knowing that the new order succeeds.

**An action that is an object can remember how to undo itself.**
