A college is fixing start hours for `n` exam papers, one paper a day, in a fixed order. Hours are numbered `1` to `h`. Paper `i` must start at an hour from `lo[i]` to `hi[i]`.

Students do not like the same timing again and again. So the start hours of two neighbouring papers must differ by **at least `g`**. The next paper may be earlier or later than the one before it.

**Count the valid timetables, modulo `1000000007`.** A timetable is the list of all `n` start hours.

Write the function `countTimetables(h, g, lo, hi)` (in Python and C: `count_timetables`) that returns this count.
