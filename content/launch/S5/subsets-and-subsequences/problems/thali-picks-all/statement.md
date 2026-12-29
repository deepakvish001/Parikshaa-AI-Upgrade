There are `n` dishes numbered `0` to `n − 1`, dish `i` with a price. A **thali** is any choice of dishes, from none to all: `2^n` thalis.

**Order:** decide dish `0` first, then `1`, and so on; at every dish, all thalis that **skip** it come before all that **take** it. For dal (`0`), rice (`1`) and sabzi (`2`):

1. the empty thali
2. sabzi
3. rice
4. rice, sabzi
5. dal
6. dal, sabzi
7. dal, rice
8. dal, rice, sabzi

**Print every thali in this order, one per line: the number of dishes, then their prices in index order. Then print how many thalis cost at most `B`.** The empty thali is the line `0` and costs `0`. Equal prices are still different dishes.

Write a recursive function `listThalis(prices, i, cur, total, budget, lines)` (in Python and C: `list_thalis`). Dishes `0` to `i − 1` are decided. Call without dish `i`, then add it to `cur`, call again and remove it. At `i = n` add one line to `lines`. Return how many of its thalis fit the budget.
