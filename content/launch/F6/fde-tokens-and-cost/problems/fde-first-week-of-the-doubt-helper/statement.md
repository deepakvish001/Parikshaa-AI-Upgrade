Forecast a month's model bill from the first seven days, and the day on which it passes the budget.

A doubt helper has been live for a week, and the finance head asks for this. Pupils do not work evenly: Sunday is the busiest day, and a school holiday is like a Sunday.

**Write `forecast(start, spent, holidays, month, budget)`.**

- `start`: the date on which the helper went live, such as `"2027-01-04"`.
- `spent`: seven amounts in paise, for `start` and the six days after it.
- `holidays`: a list of dates.
- `month`: such as `"2027-02"`, the month of `start` or a later one.

Every day of `month` gets an amount by the first rule that fits:

1. before `start`: 0, nothing was running;
2. one of the seven days: its real amount from `spent`;
3. a Sunday or a holiday: the amount of the Sunday in `spent`;
4. any other day: the amount of the **same weekday** in `spent`.

For rule 4, the day in `spent` may itself have been a holiday, and not a Sunday. Then its amount says nothing about a normal day. For that weekday use the average of the normal days in `spent` (not a Sunday, not a holiday), to the nearest paisa, a half goes up.

**Return a dict** with `bill`, the sum over the month, and `over_on`, the first date on which the month's running total is **more than** `budget`, or `None`.
