**Rewrite the class `ReportStore`**, so that readers and writers get two different faces of the same reports.

Today the store hands out itself. Whoever gets a reader can also write, and all writers are the same person.

Two interfaces are given:

- `ReportReader`: `titles()`, `lines(title)`, `authorOf(title)`
- `ReportWriter`: `write(title, line)`, `erase(title)`

`ReportStore()` starts empty and has two methods:

- `reader()` returns a `ReportReader`.
- `writer(author)` returns a `ReportWriter` that works in the name of `author`.

The reader:

- `titles()` returns the titles in the order in which the reports were made.
- `lines(title)` returns the lines of the report in the order of writing, or an empty list if there is no such report.
- `authorOf(title)` returns the author, or `-` if there is no such report.

The writer:

- `write(title, line)` adds a line. If there is no such report, it makes one that belongs to this author. It returns `false`, and changes nothing, if the report belongs to somebody else.
- `erase(title)` removes the report and returns `true`. It returns `false`, and changes nothing, if there is no such report or it belongs to somebody else. An erased title is free: whoever writes it next owns it, and it comes last in `titles()`.

The rules for the faces:

- A reader **must not be a `ReportWriter`** too, and a writer must not be a `ReportReader`. The program checks both. In JavaScript it looks which methods are there.
- A face is kept for a long time. It always shows the reports **as they are now**, and several writers are used in turn.
- The program may change a list that it got. The reports must not change with it.

Two stores share nothing. In Python the method is `author_of`.
