The doubt helper has been live for seven days. The finance head sends you the seven daily amounts: "What will the model cost this month, and next month? And on which day do we pass our budget?" Pupils do not work evenly: Sunday is the busiest day, and on a school holiday they behave as on a Sunday.

**Write `forecast(start, spent, holidays, month, budget)`.** `start` is the date on which the helper went live, such as `"2027-01-04"`. `spent` holds seven amounts in paise, for `start` and the six days after it. `holidays` is a list of dates. `month` is `"2027-02"`: the month of `start` or a later one.

Every day of `month` gets an amount by the first rule that fits:

1. before `start`: 0, nothing was running;
2. one of the seven days: its real amount from `spent`;
3. a Sunday or a holiday: the amount of the Sunday in `spent`;
4. any other day: the amount of the **same weekday** in `spent`.

One thing disturbs rule 4. If one of the seven days was itself a holiday, and not a Sunday, its amount says nothing about a normal day. For that weekday use the average of the normal days in `spent` (not a Sunday, not a holiday), to the nearest paisa, a half goes up.

Return a dict with `bill`, the sum over the month, and `over_on`, the first date on which the month's running total is **more than** `budget`, or `None`.
