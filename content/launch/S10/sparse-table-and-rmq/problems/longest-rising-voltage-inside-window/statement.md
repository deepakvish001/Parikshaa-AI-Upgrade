The line voltage is noted once every hour: `v[1..n]`. **For each shift of hours `l..r`, find the length of the longest climb that lies completely inside it.**

- A **climb** is a set of hours next to each other in which every reading is **strictly higher** than the one before it.
- One hour alone is a climb of length `1`.

Write the function `longestClimb(v, queries)` (in Python and C: `longest_climb`) that **returns one length per query, in order**.
