The log store of a pathology lab bills by the line, and last month it cost more than the rent. Somebody then kept one line in ten. The bill fell, and the next failure could not be explained: the lines that told the story were in the other nine.

You will keep **whole requests**: all the interesting ones and a few of the normal ones. Write the class `Keeper`, which sees each line as it comes.

- `Keeper(percent, slow_ms, bucket)`: `bucket(id)` gives a number from 0 to 99, always the same for the same ID.
- `take(line)`: gets the next line and returns the list of lines to write **now**, in the order in which they came. The list may be empty.
- `close()`: is called once at the end, when the app stops, and returns the last lines to write.

A line has `n` (its number, growing), `id` (the request, or `None`), `level`, `event`, and `ms` when it is the `end` of a request. The levels are `debug`, `info`, `warn` and `error`.

1. A line whose `id` is `None` belongs to no request. Write it at once, unless it is `debug`; then drop it.
2. Hold the lines of a request until you know what it was.
3. When a line with the level `error` comes, write everything held for this request, `debug` lines too, and this line. From then on write every line of this request at once, up to its `end`.
4. When `end` comes and there was no `error`, keep the request if its `ms` is `slow_ms` or more, **or** one of its lines is `warn` (the `end` line counts too), **or** `bucket(id) < percent`. To keep it means to write all its lines except `debug`. Otherwise write nothing.
5. After its `end` a request is over. If the same ID comes again, that is a new request.
6. `close()` returns all lines still held, `debug` too, sorted by `n`: a request without an `end` is probably the one during which the app fell over.
