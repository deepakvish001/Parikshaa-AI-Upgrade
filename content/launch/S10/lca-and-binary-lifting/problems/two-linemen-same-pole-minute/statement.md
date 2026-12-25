An electricity board has `n` poles joined by lines into a tree. Pole `1` is at the substation, and every other pole `i` has one line to pole `parent[i]`.

Two linemen make one trip each:

- The first starts at pole `a` at minute `0` and goes to pole `b`.
- The second starts at pole `c` at minute `s` and goes to pole `d`.

Both take the only route with no repeated pole, and need exactly 1 minute for each line. A lineman is on the grid from the minute he starts to the minute he reaches his last pole, both included. Then he goes home.

**For each pair of trips, find the first whole minute at which both linemen stand on the same pole.** Print `-1` if there is no such minute. Passing each other in the middle of a line does not count.

Write the function `meetMinutes(n, parent, trips)` (in Python and C: `meet_minutes`) that returns one number for every pair of trips.
