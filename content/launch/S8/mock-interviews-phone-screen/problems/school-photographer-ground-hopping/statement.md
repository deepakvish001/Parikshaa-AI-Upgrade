A photographer covers a school sports league. Match `i` starts at minute `start[i]` and ends at minute `end[i]`. All matches are on different grounds.

She must watch a chosen match **from start to end**. After one match she needs exactly `g` minutes to reach the next ground. So the next match can be chosen only if it starts at `end + g` or later. Her first match can start at any time.

**Find the largest number of matches she can cover.**

Write the function `mostMatches(n, g, start, end)` (in Python and C: `most_matches`) that returns this number.
