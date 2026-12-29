Turn a wide scorebook into a table by innings number: each player's first batting, second batting and so on, whatever the match number was.

**Write `by_innings(book)`.** `book` is a DataFrame with the column `player` and, for each match number `k`, the pair `runs_k`, `balls_k`, in **any order of columns**. A player who did not bat in match `k` has both cells blank.

**Return a DataFrame** whose index holds **all** players in alphabetical order. Its columns are the innings numbers `1, 2, …, L`, where `L` is the largest number of innings of any player. Each cell is the text `runs/balls` of that innings, for example `34/21`.

Innings are numbered in the order of the match numbers. A cell after a player's last innings is `NaN`. An innings of `0` runs, even with `0` balls, is an innings.
