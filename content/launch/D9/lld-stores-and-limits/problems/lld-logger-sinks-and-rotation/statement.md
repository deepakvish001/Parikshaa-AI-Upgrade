**Write the classes `Logger`, `PlainFormat`, `ShortFormat` and `RollingFile`**: a logger that writes one record to many places, each with its own look and its own least level.

The levels are the words `debug`, `info`, `warn`, `error`, from least to most serious.

Two interfaces are given. A `Sink` has `write(line)` and takes one finished line. A `LineFormat` has `format(level, text)` and returns the line for a record.

- `PlainFormat()` gives `level: text`, for example `warn: low stock`.
- `ShortFormat()` gives the level's first letter as a capital, a space and the text: `W low stock`.
- `Logger()` starts with no targets.
  - `attach(sink, format, least)` adds a target. The same sink may be attached many times, also to several loggers.
  - `log(level, text)` goes through the targets in the order of attaching. A target takes the record when `level` is at least its `least`: then its format makes the line and its sink gets it. It returns how many targets took the record. **A format is called once for each target that takes the record, and never for the others.**
- `RollingFile(limit, keep)` is a `Sink`. It starts with one empty file, the current one.
  - `write(line)` adds the line to the current file. The size of a file is the number of characters in its lines. When the line would bring the size above `limit`, a new current file is started first, unless the current one is empty. So a line longer than `limit` stands alone in its file. At most `keep` files besides the current one stay; the oldest go first.
  - `files()` returns the files, oldest first, each as the list of its lines. The caller may change what it gets, and **the sink must not notice**.

The program has a sink and a format of its own and uses them with your `Logger`.
