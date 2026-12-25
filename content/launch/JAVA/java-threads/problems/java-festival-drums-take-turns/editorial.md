## Problem

**Which class lets two drum threads play in bundles of a and b beats, in a fixed order, without ever hanging?**

```text
Input     Output
1         DTDTDT
1 1 3 3
```

With `a = 1` and `b = 1` the turn changes after each beat, so the line alternates and starts with `D`, although the tasha thread was started first.

## Understand The Problem

- `side` tells which thread is calling; the two threads call `beat` on the same object.
- `x` and `y` are the totals, so the object can know when a side is finished.

> **Note:** a finished side will never call again, so the turn must never be given to it.

## Coming Up With The Solution

### Example 1: a side runs out

Take `a = 2`, `b = 2`, `x = 5`, `y = 1`. The dhol plays two beats and passes the turn. The tasha plays its only beat; it has none left, so its turn ends early. The dhol plays two, sees that the other side is empty and keeps the turn, and plays its last beat. The line is `DDTDDD`.

**Why this example?** it shows both special cases, a short turn and a turn that is never handed over.

### Brute force

With no threads one loop could write the whole line. Here the beats come from two threads, and the scheduler may run either one, so the order has to be made by the class itself.

### Optimal

Make `beat` `synchronized`. A thread waits in a `while` loop while the turn belongs to the other side. It then hits, lowers its own count and raises the count of beats used in this turn. The turn changes only if the bundle is full or the side is empty, and the other side still has beats. Then `notifyAll()` wakes the waiting thread.

## Writing The Solution

Make one `DrumTurns`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(x + y) and the extra space is O(1).

Common mistake: changing the turn whenever the bundle is full. The last beats of the longer side then wait for a partner who has gone home.

**Before you wake someone for their turn, make sure they will still come.**
