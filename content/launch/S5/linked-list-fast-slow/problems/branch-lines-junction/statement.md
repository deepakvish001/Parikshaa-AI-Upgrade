Two branch lines of the railway meet a trunk line before they reach Bhusawal junction. The railway keeps its stations in a table: there are `n` stations, numbered `1` to `n`. Station `i` has a station code `val[i]`, and its track leads to station `nxt[i]`. If `nxt[i]` is `0`, the line ends at station `i`.

A goods train starts at station `a`, and a passenger train starts at station `b`. Each train follows the tracks until its line ends. The two lines may share their last part, like the letter Y: once they reach a common station, every station after it is common too. Or they may never meet at all.

**For each pair of trains, print the number of the first station that both trains pass. If no station is on both lines, print `-1`.**

Station codes can repeat: two different stations can have the same code, the way two small towns can both be called Rampur. "The same station" means the same **station number**, never the same code.

The stations are nodes kept in arrays: `val[i]` is the value of node `i`, `nxt[i]` is its `next`, and `0` plays the role of `nullptr` / `null`. You may walk the arrays, or build real nodes with pointers (C++) or references (Java).

Write the function `firstCommon(nxt, a, b)` (in Python and C: `first_common`) that returns that station, or `-1`.

Some facts to keep in mind:

- The line from `a` and the line from `b` never loop; each reaches `0`.
- `a` and `b` can be the same station, and one start can lie on the other line.
- The two lines can have very different lengths before they meet.
- Try to use only a few variables, not an array of marks. Two pointers are enough.
