## Problem

**Let the door's present state decide what each action does.**

```text
Input              Output
8                  yes
door gate closed   no
lock gate          yes
open gate          yes
unlock gate        no
open gate          yes
lock gate          closed
close gate
state gate
```

The gate is locked, refuses to open, is unlocked and opened. While it is open it refuses the lock. After closing, its state is closed.

## Understand The Problem

- A state class lists only the actions it allows; the given class refuses the rest.
- The answer of an action is the next state object, so `Door` needs no table of rules.
- `Door` calls the state exactly once for an action, because the state may count.

> **Note:** This is the state pattern: the object keeps one state and hands every call on to it.

## Coming Up With The Solution

### Example 1: a hostel room door at night

The door is closed. `lock()` asks `ClosedState`, which answers with `LockedState`, and the door returns true. `open()` now asks `LockedState`, which says nothing about opening, so the door stays locked and returns false.

**Why this example?** The same method gave two different results, and no line in `Door` compared a state with a word.

### Brute force

Keep a word like `closed` in the door and test it with `if` in all four actions. Three states are bearable. For the program's jammed door there is no branch, and four methods have to be opened again.

### Optimal

Give each state its own class with the shape of `DoorState`. `Door` holds one object, passes the call on, and takes what comes back unless it is nothing. A new state is a new class, and `Door` never changes.

```text
  Door ------------------> DoorState
  open, close          1   name, open, close
  lock, unlock             lock, unlock
  state                      ^
                             |
       +----------+----------+-----------+
       |          |          |           |
  OpenState ClosedState LockedState JammedState
                                  (the program's)
```

## Writing The Solution

Make one `Door`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for an action and the extra space is O(1) for a door.

Common mistake: Asking `name()` inside `Door` to choose the next state. The door then knows only the names you wrote, and the jammed door stays shut for ever.

**When an if asks what state you are in, let the state answer instead.**
