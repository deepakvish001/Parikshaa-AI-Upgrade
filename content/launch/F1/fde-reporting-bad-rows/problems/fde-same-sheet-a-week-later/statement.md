**Write `what_jumped(last, now, columns, limits)`**: compare last week's file with this week's and list what changed too much.

A district sends all its children every Monday. Last week there were 14,212, now 14,209. The total looked fine, but one school was missing, one had doubled, one had a new code, and half of the ages were gone.

`last` and `now` are lists of rows, one for each child. A row is a dict with `id`, `school` and perhaps the other `columns`. No `id` is twice in one file. `limits` has the whole numbers `alike`, `percent`, `least` and `points`.

**Return a dict with five lists**:

1. `renamed`: pairs `[old, new]`, sorted by `old`. `old` is a school code only in `last`, `new` one only in `now`. They are the same school when at least `alike` percent of `old`'s children are among `new`'s, **and** at least `alike` percent of `new`'s children were among `old`'s. (`alike` is always above 50, so no school has two partners.)
2. `gone`: the codes only in `last` that were not renamed, sorted.
3. `new`: the codes only in `now` that are not a school's new name, sorted.
4. `moved`: dicts `{"school", "was", "now"}` for the schools in both files whose number of children jumped. A renamed school counts as one school, under its **new** code. It jumped when the difference is at least `least` children **and** more than `percent` percent of `was`. Largest difference first (up or down), equal ones by code.
5. `blanks`: dicts `{"column", "was", "now"}` for the columns that got emptier, with the number of blank cells in each file, in the order of `columns`. A cell is blank when it is `None`, an empty text, or absent. Name a column when its share of blank cells, in percent of the file's rows, rose by more than `points` percentage points. From 10 percent to 16 percent is 6 points.
