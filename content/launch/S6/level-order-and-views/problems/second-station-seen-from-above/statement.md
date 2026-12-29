**Give the number of the second station of every position, from the westmost position to the eastmost.** Positions with only one station are skipped.

- A railway map is a tree with the main junction at the top. From every station at most two lines go down.
- A **left** line ends one step **west** and one row lower. A **right** line ends one step **east** and one row lower.
- Stations of one position are ranked from the top: a higher row comes first. In the same row, the one further left comes first.

Write `secondStations(root)` (in Python and C: `second_stations`) that returns these numbers as a list. If no position has two stations, return `[-1]`.
