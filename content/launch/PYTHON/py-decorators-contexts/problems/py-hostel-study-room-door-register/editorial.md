## Problem

**Which class writes a line on entering and on leaving a `with` block, even when an error ends it?**

```text
Input           Output
2               enter lab
ok 1 lab        inside lab
value 1 quiet   study
                exit lab clean
                enter quiet
                inside quiet
                study
                exit quiet ValueError
                caught ValueError
```

The `lab` visit ends cleanly. The `quiet` visit raises `ValueError`, so its exit line names that class and the program then prints `caught ValueError`.

## Understand The Problem

- `as v` receives what `__enter__` returns, so it must be the object.
- The exit line is needed for every way of leaving.
- The error must go on to the program.

> **Note:** rooms are left in the opposite order of entering.

## Coming Up With The Solution

### Example 1: two rooms and a drill

Open `red`, then `blue` inside it, and raise `KeyError` while studying. Python calls `__exit__` of `blue` with `KeyError`, which returns `False`, so the error goes on. Then `__exit__` of `red` gets the same class. No `back from` line appears, because that code was skipped.

**Why this example?** it shows that an error leaves every block on its way out, innermost first.

### Brute force

Keep a list of open rooms and print the exit lines yourself in a loop, choosing the word from the kind. It gives the same output, but every new way out of a room needs the same loop again.

### Optimal

Store `room` and `log` in `__init__`. In `__enter__` append the line and return `self`. In `__exit__` test whether the first argument is `None`; if not, its `__name__` is the word you need. Return `False`.

## Writing The Solution

Make one `RoomVisit`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * m) and the extra space is O(q * m).

Common mistake: returning `True` from `__exit__`; the error disappears and the lines after the block run as if nothing happened.

**`__exit__` always runs, and only a true value hides an error.**
