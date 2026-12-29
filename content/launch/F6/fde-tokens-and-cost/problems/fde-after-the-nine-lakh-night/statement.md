One night a loop in the homework helper asked the model the same thing until morning. The bill was nine lakh rupees. The tuition company's owner now wants two lines for every day: at the first line somebody gets a message, at the second line the helper stops spending.

**Write the class `SpendGuard(soft, hard, tell)`** with two methods. All money is whole paise, `soft ≤ hard`.

- `allow(day, worst)` is asked before each call. `worst` is the most that this call can cost. Return `True` if the day's total so far plus `worst` is **not more than** `hard`, else `False`. A refused call costs nothing, and a smaller call later that day may still fit.
- `spent(day, cost)` is told when the vendor reports what a call really cost. Add it to the total of `day`, the day on which the call **began**.

Costs come in late: the cost of a call from the evening can arrive when calls of the next day are already being asked for. So each day keeps its own total. Count only the costs that have arrived; `worst` is not kept.

`tell(kind, day, total)` sends a message, and nobody reads the tenth one. Call it at most once for each kind and day:

- `tell("warn", day, total)` as soon as a day's total reaches `soft` (exactly `soft` counts), with the total just reached.
- `tell("stop", day, total)` at the first refused call of a day, with that day's total.
