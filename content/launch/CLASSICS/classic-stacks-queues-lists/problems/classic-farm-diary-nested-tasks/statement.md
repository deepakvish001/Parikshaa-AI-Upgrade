Harpal writes his farm work in a diary as linked entries. Each entry `i` has a work code `val[i]`, a link `after[i]` to the next entry of the **same list**, and a link `side[i]` to the first entry of its own **side list** (smaller jobs that belong to it). A link `0` means there is nothing. The main list starts at entry `1`.

Harpal wants one single list. An entry is done first, then its whole side list (with all side lists inside it), and only then the entry after it.

**Return the work codes in this order.**

Write the function `flattenDiary(n, val, after, side)` (in Python and C: `flatten_diary`).
