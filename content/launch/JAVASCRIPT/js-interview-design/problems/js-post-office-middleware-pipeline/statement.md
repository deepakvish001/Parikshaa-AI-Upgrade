At a post office a parcel passes a row of counters. Each counter is a middleware `(ctx, next)`: it may work before the rest, call `next()` to let the rest run, work after it, or answer on its own without calling `next()`.

**Write `compose(middlewares)`.** It returns a function `run(ctx)` that returns a promise.

- `run(ctx)` calls the first middleware. The `next` given to middleware `i` runs middleware `i + 1` with the same `ctx`.
- `next()` returns a promise for what the next middleware returns (or for the value its promise resolves to). The promise of `run` does the same for the first.
- `next()` after the last middleware, and `run` with no middleware, resolve to `ctx.value`.
- A middleware may be a plain function or an `async` one. If it throws, the promise that called it rejects; `run` and `next` never throw at once.
- In one run, a middleware may call its `next` only once. A second call must return a rejected promise and run nothing.
- The same `run` is used for many parcels, **all at the same time**. They must not disturb each other.

The counters are written for you. Each writes notes in the diary `ctx.log`.
