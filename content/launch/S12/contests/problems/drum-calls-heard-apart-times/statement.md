**Count the different phrases of the string `s` that are calls.**

- `s` is a string of lowercase letters.
- A **phrase** is any non-empty run of neighbouring letters.
- A phrase is a **call** if you can find `k` places in `s` where it occurs, and **no letter is used by two of these places**.
- The places may touch each other. The phrase may also occur at other places; that does no harm.
- Two phrases are different if their letters differ, wherever they occur.

Write the function `countCalls(s, k)` (in Python and C: `count_calls`) that returns the count.
