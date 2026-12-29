`n` railway stations are numbered `1` to `n`. Station `i` has a code `val[i]`, and its track leads to station `nxt[i]`; `0` means the line ends at `i`. One train starts at station `a` and another at station `b`, and each follows the tracks to the end. The two lines may share their last part, like the letter Y, or never meet.

**For each pair, print the number of the first station that both trains pass, or `-1` if no station is on both lines.**

"The same station" means the same **station number**, never the same code: codes can repeat.

The stations are nodes in arrays: `val[i]` is the value of node `i`, `nxt[i]` is its `next`, and `0` plays the role of `nullptr` / `null`. You may walk the arrays or build real nodes.

Write the function `firstCommon(nxt, a, b)` (in Python and C: `first_common`) that returns that station, or `-1`.

- Neither line loops; each reaches `0`.
- `a` and `b` can be the same station, and one start can lie on the other line.
- The two lines can have very different lengths before they meet.
- Try to use only a few variables, not an array of marks. Two pointers are enough.
