The director often says "one more, exactly like that". The camera function must then run again **as it was called**, not give back the old answer.

**Write the function `remember(fn)`.** It returns a function `wrapped`.

- `wrapped(...)` calls `fn` with the same `this` and exactly the same arguments (the same count too), returns what `fn` returns, and remembers this call.
- `wrapped.again()` calls `fn` again with the `this` and the arguments of the **last call of this `wrapped`**, and returns the new result. It does not matter on whom `again` is called. If `wrapped` was never called, it returns `NOTHING`.

The program's function is `roll(scene, stamp = ++clock, ...extras)`. It returns the name of its `this` (or `nobody`), the scene, the stamp, the number of arguments it got and the extras. The program wraps `roll` twice, as recorders 0 and 1, and both actors A and B use both.
