For each pair of trips, find the first whole minute at which both linemen stand on the same pole.

`n` poles are joined into a tree. Pole `1` is at the substation, and every other pole `i` has one line to pole `parent[i]`.

- The first lineman starts at pole `a` at minute `0` and goes to pole `b`.
- The second starts at pole `c` at minute `s` and goes to pole `d`.

Both take the only route with no repeated pole, and need exactly 1 minute for each line. A lineman is on the grid from the minute they start to the minute they reach their last pole, both included. Then they go home.

**Print that first minute**, or `-1` if there is none. Passing each other in the middle of a line does not count.

Write the function `meetMinutes(n, parent, trips)` (in Python and C: `meet_minutes`) that returns one number for every pair of trips.
