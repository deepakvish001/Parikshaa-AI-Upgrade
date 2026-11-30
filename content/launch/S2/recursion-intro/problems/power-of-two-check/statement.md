The district cricket board plans knockout tournaments. In every round, the teams play in pairs and the loser of each match goes home, so the next round has **half** as many teams. The board wants tournaments with **no byes**: every round must have an even number of teams, until exactly 1 team, the champion, is left.

That works exactly when the number of teams is a **power of two**: 1, 2, 4, 8, 16, and so on. With 1 team there is nothing to play, and that team is the champion, so 1 counts (`1 = 2^0`).

You get `t` numbers. **For each number `n`, print `YES` if `n` is a power of two, and `NO` otherwise.**

Write it with one recursive function and no loop:

- `isPowerOfTwo(n)` returns true or false.
- If `n = 1`, the answer is yes.
- If `n` is odd (and bigger than 1), the teams cannot be paired, so the answer is no.
- Otherwise, the answer for `n` is the answer for `n / 2`, the next round.

Numbers can be as big as `10^18`, so use 64-bit integers. The recursion is at most about 60 calls deep.
