## Problem

**How do you wrap a function so that its last call can be run again exactly as it was made?**

```text
Input             Output
ravi meena        ravi gate 1 1
3                 ravi gate 2 1
call 0 A 1 gate   NOTHING
again 0 B
again 1 A
```

Recorder 0 saves A and the list with one word. The repeat runs `roll` again, so the missing stamp is filled by the clock once more. Recorder 1 has nothing saved.

## Understand The Problem

- A repeat is a new call: defaults run again and the actor's current name is read.
- The number of arguments is visible to `fn`, so it must not change.

> **Note:** each call of `remember` needs its own saved call.

## Coming Up With The Solution

### Example 1: a repeat after a rename

Wrap once. `A.r0("run", 4)` saves A and `["run", 4]`, then prints A's name, `run 4 2`. Rename A to kiran and let B call `again`: the saved owner is still A, the list still has two items, so the line is `kiran run 4 2`.

**Why this example?** it separates what was saved, the object and the arguments, from what is read again.

### Brute force

Keep every call in a history array and repeat its last entry. The answer is the same, but the memory grows with `q` for nothing, since only the newest entry is ever used.

### Optimal

Make two variables inside `remember`: the owner and the argument list. `wrapped` must be a normal function, so that its `this` is the object before the dot; a rest parameter keeps the arguments exactly, and `apply` passes both on. `again` is an arrow that applies `fn` to the saved pair and checks first whether anything was saved. Time per operation is the number of arguments, and memory is one call per recorder.

## Writing The Solution

Read the input, call `remember`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * k) and the extra space is O(k).

Common mistake: saving the result, so the clock and the name stay old, or listing fixed parameters, so `fn` counts arguments that were never passed.

**To forward a call, keep `this` and all the arguments, and nothing else.**
