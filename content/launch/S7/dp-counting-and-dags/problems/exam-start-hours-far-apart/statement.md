Count the ways to pick start hours for `n` papers, modulo `1000000007`.

- Hours are numbered `1` to `h`. The papers are in a fixed order, one a day.
- Paper `i` starts at an hour from `lo[i]` to `hi[i]`.
- The start hours of two neighbouring papers must differ by **at least `g`**, earlier or later.
- A timetable is the list of all `n` start hours.

**Return the number of valid timetables modulo `1000000007`.**

Write the function `countTimetables(h, g, lo, hi)` (in Python and C: `count_timetables`) that returns this count.
