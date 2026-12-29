Build the first part of a small autograd engine: a number that remembers what it was made from.

An `Entry` holds:

- `value`: the number, a float
- `parents`: a tuple of the entries it was made from, empty for a number typed in by hand
- `how`: a word, `"leaf"`, `"add"` or `"mul"`

**Finish the class `Entry` and the function `written_out(entry)`.**

- `a + b` and `a * b` make a **new** `Entry`. Its `parents` are the very entries `a` and `b`, left one first, not copies. In `a * a` the entry stands in `parents` twice. `a` and `b` do not change.
- The right side may also be a plain number, as in `a + 2.5`. Turn it into a leaf `Entry` first, then go on as usual.
- `written_out(entry)` returns the whole calculation as text. A leaf is its value written with `"%g"`. Anything else is `(left + right)` or `(left * right)`, always with brackets and with one space on each side of the sign.

The program around your code replays a **tape**: one operation a line, numbered from 0. For the last entry it prints the value, the word `how`, the number of different entries behind it (itself included), and the written-out text.
