**Write the base class `LogHandler` and its subclass `AreaLogger`**, so that a log line passes along a chain and each handler may write it.

`LogHandler` holds everything about the chain:

- `setNext(next)` puts a handler after this one and **returns `next`**, so `a.setNext(b).setNext(c)` makes the chain a, b, c. A later call replaces the old next one.
- `log(level, area, text)`: when `accepts(level, area)` is true, this handler calls its own `write(area, text)`. Then the line goes to the next handler, except when this handler has accepted it and `stops()` is true. Returns how many handlers wrote the line, from this one on.
- `accepts(level, area)` and `write(area, text)` are filled in by subclasses. `stops()` returns `false` unless a subclass changes it.

For each line that reaches a handler, `log` calls `accepts` **exactly once**: a subclass may count there.

`AreaLogger(area, level, page, last)` is a `LogHandler`:

- It accepts a line when the line's level is at least `level` and the area fits. An area fits when it is the same as `area` or begins with `area` and a `-`. The area `all` takes every line. So `pay` takes `pay` and `pay-card`, but not `payroll`.
- `write` gives the string `area: text`, with the line's area, to `page.add(line)`.
- `stops()` returns `last`.
- `setLevel(level)` changes the level for later lines.

Levels are 1 (debug), 2 (info), 3 (warning) and 4 (error). `Page` is given. The program has a subclass of its own, `EveryNth`, which accepts each n-th line that reaches it.

In Python the methods are `set_next` and `set_level`.
