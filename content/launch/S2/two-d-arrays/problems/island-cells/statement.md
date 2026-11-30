Ravi's school project is about **Chilika lake**. A drone took a photo of one part of the lake, and his teacher turned it into a map with `n` rows and `m` columns. Each cell is `#` for land or `.` for water.

Ravi wants two numbers for his chart.

1. A **lone** land cell is a `#` that has no `#` next to it. "Next to" means the **4 side neighbours**: up, down, left and right. Diagonal cells do not count. A neighbour outside the map does not exist, so it is not land.
2. A land cell is on the **border** when it is in the first row, the last row, the first column or the last column of the map.

**How many land cells are lone, and how many land cells are on the border?**

Write two functions: `countLone(g)` returns the number of lone land cells, and `countBorder(g)` returns the number of land cells on the border. The program around them reads the map and prints both numbers.

A cell can count in both numbers. If there is no land of a kind, that number is 0. The map does not have to be square.
