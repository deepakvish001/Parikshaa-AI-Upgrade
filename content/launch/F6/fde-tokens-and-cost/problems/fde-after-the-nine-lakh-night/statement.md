Build a guard that limits what a homework helper spends on model calls each day, and sends a message at two lines.

One night a loop asked the model the same thing until morning, and the bill was nine lakh rupees. The owner now wants a message at the first line and no more spending at the second.

**Write the class `SpendGuard(soft, hard, tell)`.** All money is whole paise, `soft ≤ hard`. Each day has its own total: the costs that have arrived for it.

- `allow(day, worst)` is asked before each call. `worst` is the most that this call can cost. **Return `True`** if the day's total plus `worst` is **not more than** `hard`, else `False`. `worst` is not added to the total. After a refused call, a smaller one that day may still fit.
- `spent(day, cost)` tells what a call really cost. Add it to the total of `day`, the day on which the call **began**. It can arrive late, when calls of the next day are already being asked for.

`tell(kind, day, total)` is given and sends a message. Call it at most once for each kind and day:

- `tell("warn", day, total)` as soon as a day's total reaches `soft` (exactly `soft` counts), with the total just reached.
- `tell("stop", day, total)` at the first refused call of a day, with that day's total.
