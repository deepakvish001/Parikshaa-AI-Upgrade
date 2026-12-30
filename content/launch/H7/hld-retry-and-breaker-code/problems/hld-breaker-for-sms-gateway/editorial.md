## Problem

**Decide for every message whether the gateway may be called, from what the last calls did.**

```text
Input      Output
11         a sent
2 10 1     b sent
ask 0 a    c refused
ask 1 b    d sent
bad 2 a    e refused
bad 3 b    f refused
ask 5 c    g sent
ask 13 d
ask 13 e
bad 15 d
ask 20 f
ask 25 g
```

`a` and `b` fail one after the other, so at 3 the breaker opens. It lets `d` through at 13 as a probe; `d` fails at 15, and the next probe has to wait until 25.

## Understand The Problem

- A refused message costs the clinic's app nothing: no thread waits for a gateway that will not answer.
- The rest gives the gateway time to get up, and the few probes keep the crowd away while it does.
- An answer can come after the state has changed. It then speaks of the old times.

> **Note:** The change from open to half open is not made by a timer. It happens when the next message asks.

## Coming Up With The Solution

### Example 1: a probe that comes back late

Take `limit` 1, `rest` 4, `probes` 1. `x` and `y` go out at 0. `x` fails at 1: open, number 2. At 5 `z` is the probe: half open, number 3. At 6 the answer to `y` comes, a success. Its token is 1, so it is dropped. Only the answer to `z` decides.

**Why this example?** Without the token, `y` would close the breaker, and the crowd would go to a gateway that has not answered one new call.

### Brute force

Keep all events and play them again for each question. With 2000 events that is up to 2000 steps for one answer, and the list grows all day.

### Optimal

Keep the state, the time it began and its counts, and give every change of state the next number. Put the change in one method that also clears all counts: then no state can start with the leftovers of another. `allow` returns the number as the token, and `done` begins by comparing it.

## Writing The Solution

Make one `Breaker`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per call and the extra space is O(1).

Common mistake: Treating each `done` as news about the gateway of now. In a real system slow answers are the normal case when a service is ill, so this mistake shows exactly when the breaker is needed.

**A breaker protects both sides, but only if it listens to answers of its present state alone.**
