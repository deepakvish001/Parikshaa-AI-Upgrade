## Problem

**Build a command out of other commands and make it undo itself.**

```text
Input            Output
7                40 0 70 0
set m1 red 40    0 0 0 0
set m1 gold 70   -
run m1
show
undo m1
show
diary
```

One run changes red and gold; one undo restores both, first gold and then red.

## Understand The Problem

- `Macro` has the same two methods as any command, so a macro fits into a macro.
- Undoing backwards means that each command meets the board as it was right after its own run.
- An object may run many times, so its memory is a stack and not a single field.

> **Note:** This is Command together with Composite: the whole and its parts answer the same calls.

## Coming Up With The Solution

### Example 1: the last scene of a school play

Blue stands at 5. A macro sets blue to 20 and then to 80. The run keeps 5 in the first command and 20 in the second. Undoing backwards gives 20 and then 5. Undoing forwards would give 5 and then 20, and the lamp would stay at the wrong level.

**Why this example?** One lamp set twice is the smallest case where the order can be seen.

### Brute force

Let the macro look at the kind of each command and reset the lamps itself. It must then know every kind, and the program's `Say` is never undone.

### Optimal

`SetLevel` pushes the old level in `run` and pops it in `undo`. `Macro` copies its list, runs the copy and pushes it. Its `undo` pops one copy and calls `undo` from the last to the first. The macro knows only the interface, and each run has its own record.

```text
                «interface» Command <--------+
                 run(), undo()               |
                 ^     ^     ^               | 0..*
                 |     |     |               |
          SetLevel    Say   Macro -----------+
          old levels   |    add(command)
             |         |    commands, runs not undone
             v         +-- (the program's)
           Board
        get, set
```

## Writing The Solution

Make one `Macro`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) for a run or an undo of k commands and the extra space is O(k) for each run not undone.

Common mistake: Going through the current list in `undo`. If a command was added after the run, it is undone although it never ran.

**A group that behaves like one member can be used wherever a member can.**
