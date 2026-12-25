A cricket scorebook has one row per player and, for each match number `k`, two columns: `runs_k` and `balls_k`. A player who did not bat in match `k` has both cells blank. The coach wants to compare players **innings by innings**: the first time each one batted, the second time, and so on, whatever the match number was.

**Write `by_innings(book)`.** `book` is a DataFrame with the column `player` and the pairs `runs_k`, `balls_k`, in **any order of columns**. Return a DataFrame whose index holds **all** players in alphabetical order. Its columns are the innings numbers `1, 2, …, L`, where `L` is the largest number of innings of any player. Each cell is the text `runs/balls` of that innings, for example `34/21`.

Innings are numbered in the order of the match numbers. A cell after a player's last innings is `NaN`. An innings of `0` runs, even with `0` balls, is an innings.
