As each day's number arrives, say for how many days in a row it has been at least as large as every number. The number is the count of books issued that day.

The **run** of a day is the number of days in a row, ending with that day and counting it, on which the number of books was **at most** that day's number. The run stops at the first earlier day with more books.

**Give the run of each day as soon as its number arrives.**

Write the class `Desk` with the method `addDay(books)` (in Python: `add_day`; in C: `desk_add_day`). It is called once per day, in order, and returns that day's run.
