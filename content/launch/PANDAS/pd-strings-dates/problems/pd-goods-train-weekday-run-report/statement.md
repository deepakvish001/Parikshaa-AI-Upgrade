Group goods train runs by the **weekday on which the train left**.

**Write `weekday_report(df)`.** `df` has the text columns `left` and `reached`, both as `YYYY-MM-DD HH:MM`. A run can take a few minutes or many days.

For every weekday that has at least one run, give `(day, runs, longest)`: the day as `Mon`, `Tue`, `Wed`, `Thu`, `Fri`, `Sat` or `Sun`, the number of runs, and the longest run time of that weekday in **minutes**.

**Return the list** in week order, `Mon` first.
