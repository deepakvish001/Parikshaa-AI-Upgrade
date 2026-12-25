At a temple festival, `s` bell strikes remain. Asha and Bala ring in turns. On her turn Asha strikes a number of times taken from her list `A`; on his turn Bala takes a number from his list `B`. A player may only strike at most as many times as remain. The player who cannot strike loses. Both play as well as possible.

For a starting number `s`, exactly one of these is true:

- **asha**: Asha wins, no matter who starts;
- **bala**: Bala wins, no matter who starts;
- **first**: whoever starts wins;
- **second**: whoever starts loses.

**Among all `s` from `1` to `n`, count how many are of each kind.**

Write the function `ringOutcomes(n, A, B)` (in Python and C: `ring_outcomes`) that returns the four counts in this order.
