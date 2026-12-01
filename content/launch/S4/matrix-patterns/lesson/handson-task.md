A cleaning robot works in the food court of a mall in Bengaluru. The tables stand in n rows and m columns, and each table has a token number. The robot starts at the top-left table. It goes **down** the left column, then **right** along the bottom row, then **up** the right column, then **left** along the top row. Then it moves one ring inward and does the same, until every table is clean. **Print the token numbers in the order the robot cleans the tables.**

The first line has `n` and `m` (1 ≤ n, m ≤ 300). Then come `n` lines with `m` numbers each, every one from 1 to 10^6. Print all n·m numbers on 1 line, with 1 space between them.

This is the anticlockwise spiral. Keep the 4 boundaries and change the order of the sides. Watch the grids with a single row or a single column: no table may be cleaned twice.

For the 3 × 4 grid `12 15 21 30` / `7 44 9 18` / `5 26 33 40`, the robot goes down `12 7 5`, right `26 33 40`, up `18 30` and left `21 15`. Then it cleans the inner tables `44 9`. Print `12 7 5 26 33 40 18 30 21 15 44 9`. For the 4 × 3 grid numbered 1 to 12 row by row, print `1 4 7 10 11 12 9 6 3 2 5 8`.
