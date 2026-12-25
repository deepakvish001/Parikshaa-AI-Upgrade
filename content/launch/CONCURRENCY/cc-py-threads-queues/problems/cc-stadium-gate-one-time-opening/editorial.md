## Problem

**How does a gate let waiting threads through, either for good or only once?**

```text
Input   Output
1 4     0 1
a 1     0 2
a 1     2 0
o 1     1 0
a 1
```

The gate is shut, so the first two fans wait. `open_gate` raises the flag and both walk in; the third sees the flag up and never waits.

## Understand The Problem

- Each line of output is about one gate: who got in during this step, and who is still outside.
- The one-time entry must not leave the gate open.
- An open gate stays open after `let_waiting_in`.

> **Note:** a woken fan must not check the flag a second time.

## Coming Up With The Solution

### Example 1: a gate opened for one moment

Three fans reach gate 1 and call `wait`. The guard calls `let_waiting_in`: the flag is down, so it calls `set`, which wakes all three, and then `clear`. All three walk in. A fourth fan arrives, finds the flag down and waits.

**Why this example?** it shows that waking the crowd and keeping the gate shut are two separate steps.

### Brute force

Without threads you could store a flag and a count of waiting fans and move the numbers by hand. It gives the right output but has no real waiting, and real fans are threads that must sleep until told.

### Optimal

An `Event` already does both jobs. `wait` returns at once when the flag is up, and sleeps otherwise. `set` raises the flag and wakes every sleeper; `clear` lowers it. A sleeper woken by `set` returns from `wait` even if the flag is down again by the time it runs. So the one-time entry is `set` followed by `clear`, done only when the gate is shut.

## Writing The Solution

Make one `Gate`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(g + q).

Common mistake: writing `while not event.is_set(): event.wait()`, which sends the woken fan back to sleep.

**An event remembers that it is set, and a `set` reaches all who already wait.**
