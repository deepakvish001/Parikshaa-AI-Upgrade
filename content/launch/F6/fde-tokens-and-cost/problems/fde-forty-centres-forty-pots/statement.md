Keep a monthly budget, a **pot**, for each coaching centre, and **hold** the worst cost of every call while it runs.

A tuition company sells its homework helper to forty centres. One centre went over its budget by a third: twenty pupils pressed the button in the same second, and every call saw the same money left.

**Write the class `Budgets(limits, hold)`.** `limits` is a dict from centre to its monthly limit in paise; a centre that is not in it has the limit 0. A time `at` is a text in UTC, such as `"2027-01-31T18:30:00Z"`, and never goes back from one event to the next.

- `start(call, centre, at, worst)`: **return `True`** if `worst` is not more than what is left for the centre now, and hold `worst`. Else return `False`. If the **same** `call` asks again, give the first answer again and change nothing.
- `finish(call, cost)`: the hold ends, and the real cost is spent, even if it is more than `worst`. Nothing changes at a second `finish`, or if the call never started or was refused.
- `top_up(centre, at, amount)`: the centre paid extra, for this month only.
- `left(centre, at)`: **return** limit plus top-ups, minus spent, minus held. It may be below 0.

Two more rules:

- A **month is a month in India** (UTC + 5:30). A call belongs to the month in which it started: its hold and its cost touch only that month's pot.
- A server can die, and then `finish` never comes. A hold counts only **less than** `hold` seconds after its `start`; then the money is free again. If the `finish` comes later all the same, its cost is spent as usual.
