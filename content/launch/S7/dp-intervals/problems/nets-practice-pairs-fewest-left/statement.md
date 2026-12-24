`n` cricketers stand in one line. Cricketer `i` has skill level `a[i]`. The coach sends them to the practice nets in pairs.

In one call, he picks **two cricketers who stand next to each other** and whose skill levels **differ by at most 1**. Both leave the line. The line then closes up, so the people on the two sides become neighbours.

The coach can make any number of calls, in any order he likes.

**Find the smallest number of cricketers that can be left in the line.**

Write the function `fewestLeft(a)` (in Python and C: `fewest_left`) that returns this number.
