The tuition company sells its homework helper to forty coaching centres. Each centre has a pot of money for each month. In the first month a centre in Kota went over by a third: twenty pupils pressed the button in the same second, and every call saw the same money left. So a call now **holds** its worst cost while it runs.

**Write the class `Budgets(limits, hold)`.** `limits` is a dict from centre to its monthly limit in paise; a centre that is not in it has the limit 0. A time `at` is a text in UTC, such as `"2027-01-31T18:30:00Z"`, and never goes back from one event to the next.

- `start(call, centre, at, worst)`: may this call run? `True` if `worst` is not more than what is left for the centre now, and then `worst` is held. Else `False`. A server that got no reply asks again with the **same** `call`: give the first answer again and change nothing.
- `finish(call, cost)`: the call is over. Its hold ends, and its real cost is spent, even if it is more than `worst`. A second `finish` of a call changes nothing, nor does one of a call that never started or was refused.
- `top_up(centre, at, amount)`: the centre paid extra, for this month only.
- `left(centre, at)`: limit plus top-ups, minus spent, minus held. It may be below 0.

Two rules make it hold in real life:

- A **month is a month in India** (UTC + 5:30). A call belongs to the month in which it started: its hold and its cost touch only that month's pot.
- A server can die, and then `finish` never comes. A hold counts only **less than** `hold` seconds after its `start`; then the money is free again. If the `finish` comes later all the same, its cost is spent as usual.
