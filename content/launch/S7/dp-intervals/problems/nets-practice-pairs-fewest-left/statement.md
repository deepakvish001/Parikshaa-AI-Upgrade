Remove neighbouring pairs from a line until as few people as possible are left.

`n` cricketers stand in one line, and cricketer `i` has skill level `a[i]`.

- In one call you pick **two cricketers who stand next to each other** and whose skill levels **differ by at most 1**. Both leave the line.
- The line then closes up, so the people on the two sides become neighbours.
- You may make any number of calls, in any order.

**Return the smallest number of cricketers that can be left in the line.**

Write the function `fewestLeft(a)` (in Python and C: `fewest_left`) that returns this number.
