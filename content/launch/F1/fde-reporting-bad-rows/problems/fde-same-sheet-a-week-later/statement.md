Every Monday the district sends all its children in one file. Last week there were 14,212, this week 14,209. "Nothing has changed," said everybody, and the file was loaded. In truth one school was missing, another had doubled, a third had only got a new code, and half of the ages were gone. The total had hidden it all.

**Write `what_jumped(last, now, columns, limits)`.** `last` and `now` are lists of rows, one for each child. A row is a dict with `id` and `school`, and it may have the other `columns`. Inside one file every `id` is there once. `limits` has the whole numbers `alike`, `percent`, `least` and `points`.

Return a dict with five lists:

1. `renamed`: pairs `[old, new]`, ordered by `old`. `old` is a school code that is only in `last`, `new` one that is only in `now`. They are the same school when at least `alike` percent of `old`'s children are among `new`'s, **and** at least `alike` percent of `new`'s children were among `old`'s. (`alike` is always above 50, so no school can have two partners.)
2. `gone`: the codes that are only in `last` and were not renamed, in order.
3. `new`: the codes that are only in `now` and are not the new name of a school, in order.
4. `moved`: the schools of both files whose number of children jumped, as dicts `{"school", "was", "now"}`. A renamed school is one school here, under its **new** code. It has jumped when the difference is at least `least` children **and** more than `percent` percent of `was`. The largest difference (up or down) comes first, equal ones by code.
5. `blanks`: the columns that got emptier, as dicts `{"column", "was", "now"}` with the number of blank cells in each file, in the order of `columns`. A cell is blank when it is `None`, an empty text, or absent. A column is named when its share of blank cells, in percent of the file's rows, has risen by more than `points` percentage points. From 10 percent to 16 percent is 6 points.
