Decide whether the first player can force a win in a game of reaching a total. Tokens numbered `1` to `m` lie on the table. Farhan and Gurdeep take turns, and **Farhan goes first**. On a turn, a player picks up one token that is still there and adds its number to a shared total, which starts at `0`. A picked token never comes back.

The player whose pick makes the total `T` **or more** wins at once. If all tokens are picked and the total is still below `T`, nobody wins.

**Decide whether Farhan can force a win, however Gurdeep plays.** Print `YES` or `NO`.

Write the function `canWin(m, T)` (in Python and C: `can_win`) that returns true or false.
