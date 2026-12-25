The repair shelf of a conservation room is empty in the morning. Folios stand on it in one line, and each folio is written in a script with a number. Two kinds of things happen:

- `1 p c s`: a packet of `c` folios, all in script `s`, is slipped into the line right after its first `p` folios.
- `2 l r`: the folios at places `l` to `r` are taken away. The rest close the gap.

A **stretch** is a largest group of neighbouring folios that all have the same script.

**After every event, report the length of the longest stretch and the number of stretches.** An empty shelf gives `0 0`.

Write the function `scriptStretches(ops)` (in Python and C: `script_stretches`) that returns, for each event in order, these two numbers one after the other.
