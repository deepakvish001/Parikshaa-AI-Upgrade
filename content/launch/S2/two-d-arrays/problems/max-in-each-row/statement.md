On Saturday night, the boys of Krishna Hostel play a phone quiz game. There are `n` players and `m` rounds. In each round a player gets points for right answers and **loses** points for wrong ones, so a round score can be **zero or negative**. The scores form a grid: row `r` is a player, column `c` is a round.

The warden, Mr. Iyer, writes the results on the notice board. He wants two things:

1. For **each player**, the best round score and the round where it happened. If the best score appears in more than one round, give the **first** of those rounds.
2. For the **whole night**, the player and the round of the best score of all. If the best score appears more than once, give the **first** one when you read the grid row by row, from the top row to the bottom row and left to right inside a row. So a smaller player number wins, and for the same player a smaller round number wins.

Players and rounds are numbered from 1 in the output.

Write two functions:

- `firstMaxIndex(row)` returns the column, counting from 0, of the first biggest value in one row;
- `overallBest(g, cols)` gets the grid and `cols`, where `cols[r]` is the answer of `firstMaxIndex` for row `r`, and returns the row and the column, both counting from 0, of the best cell of the whole grid.

The program around them reads the input, calls `firstMaxIndex` for every row, calls `overallBest` once, adds 1 to every row and column number, and prints the result.

**Print, for each player, the best score and its round; then print the player and the round of the best score of the night.**
