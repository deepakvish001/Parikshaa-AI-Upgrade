A railway map is drawn like a tree with the main junction at the top. From every station at most two lines go down. A **left** line ends one step **west** and one row lower. A **right** line ends one step **east** and one row lower. So several stations can be at the same east-west position.

Stations of one position are ranked from the top: a higher row comes first. In the same row, the station that is further left in that row comes first.

The first station of every position already has a signboard. **The railway now wants the number of the second station of every position, from the westmost position to the eastmost.** Positions with only one station are skipped.

Write the function `secondStations(root)` (in Python and C: `second_stations`) that returns these numbers as a list. If no position has two stations, return `[-1]`.
