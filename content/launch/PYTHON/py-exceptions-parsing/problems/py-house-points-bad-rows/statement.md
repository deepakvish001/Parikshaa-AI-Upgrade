On sports day, teachers wrote house points as rows like `red=10` or `blue = -5`. Some rows are wrong.

**Write the function `add_points(rows)`.** It returns a tuple `(totals, bad)`: a dictionary from house to its total points, and a list of the numbers of the bad rows (the first row is 1).

- An empty row is skipped. It is not bad.
- Otherwise split the row at the **first** `=`. The house is the left part and the points are the right part, both without outer spaces.
- A row is bad if it has no `=`, the house is empty, or `int` cannot convert the points. A bad row changes nothing and adds no house.

The program around the function prints the houses in the order they first got points, then the bad rows.
