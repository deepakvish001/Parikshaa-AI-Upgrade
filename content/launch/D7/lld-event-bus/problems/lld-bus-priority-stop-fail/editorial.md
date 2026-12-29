## Problem

**Call the handlers by priority, and keep a stop and a failure apart.**

```text
Input               Output
6                   1
log diary 2         2
stop guard 5 rain   3
log bell 8          bell
emit tea            guard
emit rain           diary
failures            3 0 no
                    bell
                    guard
                    2 0 yes
                    -
```

`rain` reaches the bell and the guard. The guard returns `true`, so 2 were called and the diary is left out.

## Understand The Problem

- A stop is a decision: the handler says so with its return value.
- A failure is an accident: the bus takes note, and nobody else suffers.
- The number tells which subscription failed, even when it is long gone.

> **Note:** Handlers do not know each other. All that ties them together, order and stopping, lives in the bus.

## Coming Up With The Solution

### Example 1: a school's morning bell

Three handlers with priorities 7, 7 and 3. The first throws, the second returns `false`, the third `true`. The report is 3 called, 1 failed, stopped yes.

**Why this example?** One round shows all three ways a call can end.

### Brute force

Sort at each `publish`. It works, but the same order is found again for every event, although it only changes when somebody comes or goes.

### Optimal

`subscribe` puts the new one in its place, so `publish` is a short loop: count, call, look at the result. The `try` holds one call only. `Report` carries the three answers together, and `failures()` gives a copy, so the memory of the bus stays its own.

```text
     EventBus                       «interface»
   subscribe, cancel  ---------->     Handler
   publish, failures      0..*    handle(event): stop?
        |                            ^    ^    ^
        | makes                      |    |    |
        v                          Log  Stop  Break
      Report                       (the program's)
   called, failed, stopped
```

## Writing The Solution

Make one `EventBus`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(h) for a publish, O(h log h) for a subscribe and the extra space is O(h + failures).

Common mistake: One `try` around the whole loop. The bus does not crash and all looks well, but every handler after the broken one is silently left out.

**Catch a failure as close to its cause as you can, and let the others work.**
