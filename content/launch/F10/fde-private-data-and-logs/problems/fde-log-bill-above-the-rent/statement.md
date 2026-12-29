As log lines come in, decide which **whole requests** to write: all the interesting ones and a few normal ones.

A pathology lab pays its log store by the line, more than its rent. Keeping one line in ten was cheaper, but lost the lines that explained the next failure.

**Write the class `Keeper`.**

- `Keeper(percent, slow_ms, bucket)`: `bucket(id)` gives a number from 0 to 99, always the same for an ID.
- `take(line)`: gets the next line. **Return the list of lines to write now**, in the order they came. It may be empty.
- `close()`: called once, at the end. **Return the last lines to write.**

A line has `n` (its number, growing), `id` (the request, or `None`), `level` (`debug`, `info`, `warn` or `error`), `event`, and `ms` when it is the `end` of a request.

1. If `id` is `None`, write the line at once, but drop it if it is `debug`.
2. Hold the other lines until you know what the request was.
3. When an `error` line comes, write everything held for this request, `debug` too, and this line. From then on write every line of it at once, up to its `end`.
4. When `end` comes without an `error` before, keep the request if its `ms` is `slow_ms` or more, **or** one of its lines is `warn` (`end` counts too), **or** `bucket(id) < percent`. Then write all its lines except `debug`. Otherwise write nothing.
5. After its `end` a request is over. The same ID later is a new request.
6. `close()` returns all lines still held, `debug` too, sorted by `n`.
