**Return the work codes of a multilevel linked list in one order: an entry first, then its whole side list (with all side lists inside it), and only then the entry after it.**

Each entry `i` has a work code `val[i]`, a link `after[i]` to the next entry of the **same list**, and a link `side[i]` to the first entry of its own **side list**. A link `0` means there is nothing. The main list starts at entry `1`.

Write the function `flattenDiary(n, val, after, side)` (in Python and C: `flatten_diary`).
