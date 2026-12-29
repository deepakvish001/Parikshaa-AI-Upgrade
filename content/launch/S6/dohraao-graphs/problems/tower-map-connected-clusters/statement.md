**Find the number of tower clusters and the number of towers in the biggest cluster.**

- A district map has `r` rows and `c` columns. A cell with `#` has a tower, and a cell with `.` is empty.
- Two towers whose cells share a side are wired together. Cells that touch only at a corner are not.
- Towers joined directly or through other towers form one **cluster**.

Write `towerClusters(grid)` (in Python and C: `tower_clusters`) that returns the two numbers.
