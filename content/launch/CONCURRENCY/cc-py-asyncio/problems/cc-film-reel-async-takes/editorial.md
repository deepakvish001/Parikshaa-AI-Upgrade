## Problem

**How do you write one class that hands out takes to `async for` and one that guards a camera for `async with`?**

```text
Input            Output
1                cam 1000 4 6 reads 4 end
0 5 4 0 6 -1 9   cameras on 0
```

In sample 1 the reads give 4, 0, 6 and -1. Two takes are handed out, the 0 is skipped, and the 9 stays on the tape.

## Understand The Problem

- `read` and both switches are coroutines, so each needs `await`.
- The end of the reel is permanent for that object.
- A stopped reel raises an exception inside the `async with` block.

> **Note:** every reel has its own objects, and all reels run together.

## Coming Up With The Solution

### Example 1: a stopped reel

Take the tape 0, 3, 5, -1 with stop number 3. `__aenter__` switches the camera on. The first call of `__anext__` reads 0, loops, reads 3 and returns it. The director raises, `__aexit__` switches the camera off and returns nothing, so the exception goes on. Two reads were made and the line ends with `stop`.

**Why this example?** it shows skipping and leaving early in one go.

### Brute force

A plain loop over a list gives the same takes, but the numbers arrive one await at a time, and the caller wants `async for`. So the loop has to live inside an object.

### Optimal

`__aiter__` returns the object itself. `__anext__` is a coroutine: it keeps reading while the number is 0, returns a positive one, and on -1 sets a flag and raises `StopAsyncIteration`. With the flag set it raises at once without reading. `__aenter__` awaits the switch and returns the handle. `__aexit__` runs on every way out; its return value `None` lets the exception travel on.

## Writing The Solution

Make one `Takes`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total L) and the extra space is O(total L).

Common mistake: forgetting the flag, so a later request reads past the end; or returning `True` from `__aexit__` and losing the error.

**An iterator that has ended stays ended, and a context manager cleans up without hiding anything.**
