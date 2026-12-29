## Problem

**Let threads read a whole set of settings without waiting while others replace it.**

```text
Input        Output
6            5
get rate     2
set tax 18   1 -1
held tax     2 5
hold         -1
held rate
get seats
```

The kept settings are version 1 and never hear of tax. After `hold` the kept ones are version 2, where rate is still 5.

## Understand The Problem

- A `Settings` object is finished when its constructor ends. After that everybody may read it without a lock.
- The box has only one thing that changes: which `Settings` object is the one of now.
- An update depends on the settings it read, so it must notice when those are no longer the settings of now.

> **Note:** Immutable means more than `final`: the map inside must belong to nobody else.

## Coming Up With The Solution

### Example 1: two clerks raise the same fare

The fare is 20 in version 3. Clerks A and B both read it. A puts 21 in place as version 4. B tries to put its own 21 in place of version 3, but version 4 is there now. So B reads again, sees 21 and makes 22 in version 5.

**Why this example?** It shows how the swap finds out that somebody else was faster.

### Brute force

Keep one map and lock every read and every update. Nothing is ever mixed, but thousands of readers stand still while one slow edit runs.

### Optimal

Split the work into two classes. `Settings` copies its values once and never changes. `SettingsBox` holds one `AtomicReference`. A read is one look at it. An update builds a whole new object and calls `compareAndSet(now, next)`, which swaps only if `now` is still there, and otherwise starts again. This shape makes a half-done change impossible: there is no moment at which only a part of the new values is in place. A lock around `update` alone is right too.

```text
  SettingsBox                       Settings (never changes)
  place: one reference -----------> version
  current()                         own copy of the values
  update(edit) --+                  get(key), asMap()
                 |
                 +--> «interface» Edit
                      next(now) -> map of all new values
```

## Writing The Solution

Make one `SettingsBox`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m) for an update, O(1) for a read and the extra space is O(m).

Common mistake: Making the reference `volatile` and stopping there. Readers are fine, yet two updates that began from the same version overwrite each other, and one is lost.

**Do not change what others are reading; build the next one and swap it in.**
