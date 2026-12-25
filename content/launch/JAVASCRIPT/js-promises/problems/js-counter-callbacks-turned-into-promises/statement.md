The old machines at a post office counter answer through a callback: you call `machine(a, b, ..., done)`, and it later calls `done(error, result1, result2, ...)`.

**Write `promisify(fn)`.** It returns a new function. Calling the new function with some arguments calls `fn` with the same arguments, followed by your own callback, and returns a promise.

- `fn` must be called with the same `this` as your new function.
- The call failed if `error` is anything other than `null` or `undefined`. Then reject with `error`. An error code `0` is still an error.
- Otherwise resolve with `undefined` if there were no results, with the result itself if there was one, and with an array of them if there were two or more.
- If `fn` throws, the promise rejects with what it threw. The new function itself never throws.
- If the callback is called again, the later calls change nothing.

The callback may run at once or later. Do not use `util.promisify`: its rules differ.
