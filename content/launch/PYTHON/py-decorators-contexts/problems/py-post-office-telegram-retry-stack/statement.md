Write a decorator that calls a function again after chosen errors. Sending a telegram can fail with `LineBusy`, `LineDown` or `BadAddress`.

**Write `retry(times, on)`, used as `@retry(3, on=LineBusy)` above a function.**

- A call of the decorated function calls the original at most `times` times in all, and returns its result as soon as one call succeeds.
- It tries again only after an error that matches `on`. `on` is one error class or a tuple of classes, as in `except on`.
- Any other error passes on at once.
- When the last try also fails, that same error passes on.
- Every new call starts again with `times` tries.
- All positional and keyword arguments reach the original.
- The decorated function keeps the original's name and docstring.

For each job the program wraps a function `send` in zero to three `retry` layers. The first layer listed is written highest above the function, so it is the outermost. Then it calls the wrapped function several times. A script says what each real try does; every job starts a fresh script, and after the script ends every try succeeds.
