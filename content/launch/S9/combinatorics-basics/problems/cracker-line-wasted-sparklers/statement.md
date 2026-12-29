**Find the sum of the waste over all choices of which `?` packets are bombs, modulo `1000000007`.**

- The line is a string `s`: `1` is a bomb, `0` is a sparkler, and `?` is a packet whose label is lost.
- **Exactly `r` of the `?` packets are bombs** and all the other `?` packets are sparklers.
- The **waste** of a line is the number of pairs of positions `i < j` with a bomb at `i` and a sparkler at `j`.
- Every choice of the `r` bomb packets is possible.

Write the function `totalWaste(s, r)` (in Python and C: `total_waste`) that returns this sum.
