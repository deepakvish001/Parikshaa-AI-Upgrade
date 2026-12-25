Crackers stand in a line and are lit from left to right. The line is a string `s`: `1` is a loud bomb, `0` is a sparkler, and `?` is a packet whose label is lost. **Exactly `r` of the `?` packets are bombs** and all the other `?` packets are sparklers.

A sparkler is spoiled by the smoke of every bomb lit before it. So the **waste** of a line is the number of pairs of positions `i < j` with a bomb at `i` and a sparkler at `j`.

Every choice of the `r` bomb packets is possible. **Find the sum of the waste over all these choices**, modulo `1000000007`.

Write the function `totalWaste(s, r)` (in Python and C: `total_waste`) that returns this sum.
