## Problem

**How do you chain middlewares so that each can act before and after the rest, safely, for many runs at once?**

```text
Input   Output
3 2     1> 1< => 10
log 1   1> 1< => 16
add 5
mul 2
0 3
```

The first parcel starts at 0, `add` makes it 5, the end gives 5 back and `mul` returns 10. The second goes from 3 to 8 and returns 16. `log` writes one note on the way in and one on the way out.

## Understand The Problem

- The value returned travels back through `next()`.
- A plain function that throws must look like a rejected promise to whoever called `next()`.
- The guard is per run and per middleware.

> **Note:** `next().catch(...)` works only if `next` returns a promise even when something throws.

## Coming Up With The Solution

### Example 1: a two counter office

Counters `log 3` then `add 2`, parcel 1. `run` calls `dispatch(0)`: `log` notes `3>` and calls `next`. `dispatch(1)` adds 2 and calls its own `next`. `dispatch(2)` is past the end and resolves to 3. That 3 travels back to `log`, which notes `3<` and returns it.

**Why this example?** one trip goes down the chain and one comes back.

### Brute force

Slice the list at every step and compose the rest again. It is correct but copies the list again and again for 200 parcels of 30 counters.

### Optimal

Inside `run`, define an `async` function `dispatch(i)`. Past the end it returns `ctx.value`. Otherwise it makes a fresh `next` with a local flag `called` and returns `middlewares[i](ctx, next)`. Being `async`, it turns both values and throws into promises.

## Writing The Solution

Read the input, call `compose`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(p * m) and the extra space is O(m).

Common mistake: keeping one counter or set of called middlewares outside `run`, so the second parcel is refused because of the first.

**State of a run lives inside the run.**
