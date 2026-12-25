## Problem

**How do you return a result and still leave the machine clean on every way out?**

```text
Input   Output
3 5     time 18 meter=0 door=open
4 0     overload meter=0 door=open
7 0     power cut meter=0 door=open
3 1
```

The first wash returns 10 + 2 * 4 = 18. Seven clothes are over the limit, so `overload` is printed. The third wash ends with `PowerCut`, which the program catches itself. All three lines show a reset meter and an open door.

## Understand The Problem

- There are three ways out: a normal return, a caught overload and a power cut passing through.
- The meter must be read before it is reset.
- The power cut must still reach the caller.

> **Note:** after a failed spin the meter is not 0, so the cleanup is needed there too.

## Coming Up With The Solution

### Example 1: a wash that loses power

The door locks and `spin(6)` adds 6 minutes, then throws `PowerCut`. The `catch` names only `IllegalStateException`, so it does not match. Before the exception leaves the method, `finally` runs: the meter becomes 0 and the door opens. Then the caller receives the `PowerCut`.

**Why this example?** cleanup happens even though no line of the method handles this exception.

### Brute force

Write `reset` and `unlock` before every `return`, and add a second `catch` that cleans up and throws the power cut again. Three copies work, but a new way out needs a new copy.

### Optimal

Lock first. Inside `try`, spin and write `return m.meter();`. Java works out the value of a `return` before it runs `finally`, so the minutes are safe even though `finally` resets the meter. Catch only `IllegalStateException` and return -1. Put `reset` and `unlock` in `finally`, once.

## Writing The Solution

Read the input, call `wash`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: writing `return` inside `finally`. It replaces whatever was about to happen, so the power cut silently disappears. Reading the meter after the whole statement is wrong too: it is already 0.

**Choose the result in `try`, clean up in `finally`, and never return from `finally`.**
