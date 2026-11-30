The mess of Tagore Hostel has `n` dishes on the counter today, numbered `0` to `n − 1`. Dish `i` has a price. A **thali** is any choice of dishes: each dish is either in it or not. A thali can be empty, and it can have every dish. So there are exactly `2^n` thalis.

Meera, the mess secretary, wants a list of **all** of them, in a fixed order, and wants to know how many fit a budget of `B` rupees.

**The order.** Decide dish `0` first, then dish `1`, and so on. At every dish, list all the thalis that **skip** it before all the thalis that **take** it. So the empty thali comes first and the thali with every dish comes last.

For example, take 3 dishes: dal (`0`), rice (`1`) and sabzi (`2`). The 8 thalis in order are:

1. skip, skip, skip: the empty thali
2. skip, skip, take: sabzi
3. skip, take, skip: rice
4. skip, take, take: rice, sabzi
5. take, skip, skip: dal
6. take, skip, take: dal, sabzi
7. take, take, skip: dal, rice
8. take, take, take: dal, rice, sabzi

**Print every thali in this order, one per line: the number of dishes in it, then their prices in index order. Then print how many thalis have a total price of at most `B`.** The empty thali is the line `0`, and its total is `0`, so it always fits. Two dishes with the same price are still two different dishes.

Write it as a recursive function `listThalis(prices, i, cur, total, budget, lines)` (in Python and C: `list_thalis`). Dishes `0` to `i − 1` are already decided, `cur` holds the ones taken, and `total` is their cost. The function first calls itself without dish `i`, then adds dish `i` to `cur`, calls itself with it, and removes it again. When `i = n`, `cur` is one finished thali: it adds one line to `lines`. It returns how many of its thalis fit the budget.
