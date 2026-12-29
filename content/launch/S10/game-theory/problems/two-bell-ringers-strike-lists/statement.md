For every starting number up to `n`, say who wins when the two players have different move lists.

- `s` strikes remain. Asha and Bala ring in turns.
- Asha strikes a number of times from her list `A`, Bala from his list `B`, never more than remain.
- The player who cannot strike loses. Both play as well as possible.

For each `s` exactly one holds:

- **asha**: Asha wins, whoever starts;
- **bala**: Bala wins, whoever starts;
- **first**: whoever starts wins;
- **second**: whoever starts loses.

**Among all `s` from `1` to `n`, count how many are of each kind.**

Write the function `ringOutcomes(n, A, B)` (in Python and C: `ring_outcomes`) that returns the four counts in this order.
