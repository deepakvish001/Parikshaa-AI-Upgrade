## Problem

**How do you line up normal steps and repair steps so that an error jumps to the next repair?**

```text
Input       Output
10 5        1 got 10
add 5 1     2 got 15
need 20 0   4 saw short20
add 100 0   5 got 7
fix 7 2     passed 8
add 1 0
```

Desk 1 gives 15, desk 2 rejects, desk 3 never runs, the warden returns 7, and desk 5 adds 1.

## Understand The Problem

- A desk receives points; a warden receives the error object.
- A stage may throw at once or reject later, and both must behave the same.

> **Note:** the position of a `catch` in the chain decides which failures it can see.

## Coming Up With The Solution

### Example 1: a warden who says no

Start with 2 points and the stages "need 5", "deny 1", "fix 30", "add 4". The first desk throws `short5`. The first warden sees it and throws `denied1`. The second warden sees `denied1` and returns 30. The last desk gives 34, and the promise fulfils.

**Why this example?** a repair step can itself fail, and the next repair handles that in the same way.

### Brute force

Keep a flag and the current error yourself, and write `if` tests in every step. You must also turn thrown errors and rejected promises into the same thing by hand, which is easy to get wrong.

### Optimal

Promises already have these two roads. Start from `Promise.resolve(start)`. For a desk, replace the chain with `chain.then(run)`; for a warden, with `chain.catch(run)`. A throw inside a callback becomes a rejection, a returned promise is waited for, and a callback for the other road is passed over. Return the last promise, so the caller learns how it ended. One step of work is done for each stage.

## Writing The Solution

Read the input, call `runDesks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m) and the extra space is O(m).

Common mistake: collecting all the wardens into one `catch` at the end; the desks after a repair then never run.

**`catch` is not the end of a chain; after it the chain walks on.**
