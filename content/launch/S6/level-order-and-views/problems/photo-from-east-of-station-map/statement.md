**Print the numbers of the stations a painter sees from the east, from the top row to the bottom row.**

- A railway map has the main junction at the top. From every station at most two lines go down, a left one and a right one.
- Stations the same number of stops from the junction are on one row, with left branches kept west of right branches.
- In every row he sees only **the station that is farthest east**.

Write `eastView(root)` (in Python and C: `east_view`) that returns them as a list.
