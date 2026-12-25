## Problem

**Which two functions keep one state, change it only through reducers, and tell the listeners about real changes?**

```text
Input         Output
2 6           a 3
north south   b 3
sub a plain   3 0 new
sub b once    a 5
add north 3   3 2 new
get
add south 2
get
```

In sample 1 the first add calls both listeners and `b` leaves. Each `get` sees a new object, because one slice changed in between. The second add reaches only `a`.

## Understand The Problem

- A change means a different object, not a different sum: adding 4 and then taking 4 away still gives a new object.
- The listener list can change while you are walking it.

> **Note:** a removed listener must be skipped even if it is in your copy of the list.

## Coming Up With The Solution

### Example 1: a drop in the middle of a round

Listeners `p`, `q`, `r` subscribe, and `p` removes `q` when called. A change copies the list and calls `p`, which turns `q` off. The walk reaches `q` in the copy, sees it is off and skips it, then calls `r`. On the live array, removing an earlier entry would instead shift the others and skip one.

**Why this example?** it needs both the copy and the flag, and neither is enough alone.

### Brute force

Change one object in place and call everybody after every dispatch. It costs the same time, but no `===` check can ever see a change, and unchanged actions wake the listeners for nothing.

### Optimal

The combined reducer runs every slice and remembers if any result differs; if none does, it returns the old state. The store compares old and new, and only then walks a copy of the list. Each entry carries an `on` flag, so removal works during a round and a second removal does nothing.

## Writing The Solution

Read the input, call `createStore`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * (k + L)) and the extra space is O(k + L).

Common mistake: splicing at `indexOf` without checking: the second removal gets `-1` and deletes the last listener.

**Keep the old object when nothing changed, and never walk a list that the callbacks can edit.**
