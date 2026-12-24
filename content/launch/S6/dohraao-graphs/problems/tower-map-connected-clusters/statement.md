A telecom office draws its district as a map with `r` rows and `c` columns. A cell with `#` has a tower, and a cell with `.` is empty. Two towers whose cells share a side are wired to each other. Cells that touch only at a corner are not wired. Towers joined directly or through other towers form one **cluster**.

**Find the number of clusters and the number of towers in the biggest cluster.**

Write the function `towerClusters(grid)` (in Python and C: `tower_clusters`) that returns the two numbers.
