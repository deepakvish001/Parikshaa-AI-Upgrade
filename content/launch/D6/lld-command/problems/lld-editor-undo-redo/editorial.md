## Problem

**Make edits that can take themselves back, and an editor that keeps them in order.**

```text
Input              Output
8                  yes
insert 0 namaste   yes
insert 7 ji        namaste white
erase 0 2          yes
undo               namasteji white
undo
show
redo
show
```

Two undos walk back over the erase and the second insert. The redo then runs that insert again.

## Understand The Problem

- The answer of `insert` is the real place, and the answer of `remove` is the lost text. Undo needs exactly these.
- Undo takes the latest command first, so each command finds the page as it left it.
- A new edit starts a new path, so what waited for a redo is gone.

> **Note:** This is the Command pattern with a second method: the object that does the work also knows how to undo it.

## Coming Up With The Solution

### Example 1: a birthday card

The page holds "happy". Insert "day" at 30: it goes to 5, and the command keeps 5. Erase 2 from 0: the command keeps "ha" and the page shows "ppyday". Undo puts "ha" back at 0. Undo again takes 3 letters out at 5, and "happy" is left.

**Why this example?** Position 30 never existed, so only the place that came back helps.

### Brute force

Copy the whole text before every edit. With a page of thousands of letters each small edit costs a full copy, and a command that changes something else, like the colour, is not brought back.

### Optimal

Each command stores its own little memory in `run` and uses it in `undo`. The editor holds two lists and moves commands from one to the other; it never looks inside. That is why it can undo `Paint`, which it has never seen. The limit is a cut at the old end of the first list.

```text
   Editor ----- done, undone -----> «interface» Command
   run, undo, redo         0..*     run(page), undo(page)
      |                               ^      ^       ^
      |                               |      |       |
      v                            Insert  Erase   Paint
     Page <--------------------------+------+    (the program's)
   insert, remove, text
```

## Writing The Solution

Make one `Editor`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for each edit, n letters on the page and the extra space is O(limit) commands.

Common mistake: Letting the editor do the undoing with an `if` for each kind, or with copies of the text. Both work until a command touches something that the editor does not know.

**Whoever makes a change is the best one to take it back.**
