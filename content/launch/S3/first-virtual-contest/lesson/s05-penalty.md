**Penalty.** In count-and-penalty rounds, more solved ranks first; on a tie, less penalty wins. The penalty adds up, over **solved problems only**, the minute of acceptance plus a fixed cost per wrong try before it, often 10 minutes:

| Problem | Accepted at minute | Wrong tries | Penalty |
|---|---|---|---|
| A | 8 | 0 | 8 |
| B | 25 | 1 | 35 |
| C | never | 2 | 0 |
| Total | | | 43 |

The wrong tries on C cost nothing, because C was never solved. Many sites ignore a compile error or a failure on test 1; check the rules page.

**Pretests.** In some rounds your code runs on only part of the tests during the round. After it, the full system tests run, and code that passed pretests can still fail, often on overflow or the biggest n.

**Hacks.** In some rounds you may submit a test that breaks someone's accepted code. A successful hack fails their solution; in point rounds it also earns points, and a failed attempt costs points. After the round, good hacks can join the final tests.
