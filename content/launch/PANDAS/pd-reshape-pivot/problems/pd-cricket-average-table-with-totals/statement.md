A cricket club notes every innings: the player, the ground and the runs. The coach wants a table of **average runs per innings**: a row for each player, a column for each ground, and also a `Total` column and a `Total` row.

**Write `average_table(innings)`.** `innings` is a DataFrame with the columns `player`, `ground` and `runs`. Return a DataFrame with the players in alphabetical order and then the row `Total`. Its columns are the grounds in alphabetical order and then the column `Total`.

Every number is the average of **all the innings** it stands for. For example, the `Total` of a player is the average of all innings of that player, on every ground. A player who never batted on a ground has `NaN` in that cell.
