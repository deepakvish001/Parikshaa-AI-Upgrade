A library prints one long label strip of lowercase letters, the string `strip`. The librarian has `k` shelf codes `code`, all of the same length `L`. Some codes may be equal to each other.

A **good start** is a position where the strip, from there on, begins with all `k` codes written one after another with no gap, **each code used exactly as many times as it appears in the list**, in any order.

**Find every good start.** Positions are counted from `1`, from left to right.

Write the function `joinedStarts(strip, code)` (in Python and C: `joined_starts`) that returns the list of good starts (in C, write them into the array given to you and return how many).
