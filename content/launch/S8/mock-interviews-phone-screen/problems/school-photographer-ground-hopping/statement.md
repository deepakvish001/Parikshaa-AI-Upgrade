**Find the largest number of matches a photographer can cover.** Match `i` starts at minute `start[i]` and ends at minute `end[i]`. All matches are on different grounds.

- A chosen match must be watched **from start to end**.
- After a match, it takes exactly `g` minutes to reach the next ground. So the next match can be chosen only if it starts at `end + g` or later.
- The first match can start at any time.

Write the function `mostMatches(n, g, start, end)` (in Python and C: `most_matches`) that returns this number.
