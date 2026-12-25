## Problem

**Which context manager mutes one family of errors and lets every other error through?**

```text
Input                 Output
3                     1 muted 1
glitch 3 ok wire ok   2 clean 1
glitch 2 ok ok        0 muted 2
glitch 1 glitch
```

The first check has one `ok`, then a loose wire. A loose wire is a `SensorGlitch`, so it is muted and the count becomes 1.

## Understand The Problem

- A kind covers itself and its child classes, never its parent or its sibling.
- A block that ends normally swallows nothing, so the count does not change.

> **Note:** `__exit__` also runs when nothing failed; then all three arguments are None.

## Coming Up With The Solution

### Example 1: a sibling error

Take a battery monitor and the readings `ok wire`. One good reading runs, then `LooseWire` is raised. `__exit__` asks `issubclass(LooseWire, LowBattery)`. Both are children of `SensorGlitch`, but neither is a child of the other, so the answer is False and the error goes out to the program.

**Why this example?** sharing a parent is not enough to be covered.

### Brute force

A plain `try` around each check with a table of who covers whom gives the same lines. It works here, but every place that needs muting must repeat the table and the counting.

### Optimal

`__exit__(exc_type, exc, tb)` is called when the block ends in any way. If `exc_type` is not None and `issubclass(exc_type, self.kind)` holds, add one and return True, which tells Python the error is handled. In every other case return False. The counter lives on the object, so it grows across blocks.

## Writing The Solution

Make one `Mute`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total readings) and the extra space is O(1).

Common mistake: returning True without looking at the class, which hides a patient alarm.

**A True from `__exit__` erases an error, so give it only when you mean it.**
