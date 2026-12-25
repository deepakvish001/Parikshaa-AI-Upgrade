One gulab jamun is left in the hostel mess. Farhan and Gurdeep play for it with tokens numbered `1` to `m`, all lying on the table. They take turns, and **Farhan goes first**. On a turn, a player picks up one token that is still on the table and adds its number to a shared total, which starts at `0`. A picked token never comes back.

The player whose pick makes the total `T` **or more** wins at once. If all tokens are picked and the total is still below `T`, nobody wins.

**Decide whether Farhan can force a win, however Gurdeep plays.** Print `YES` or `NO`.

Write the function `canWin(m, T)` (in Python and C: `can_win`) that returns true or false.
