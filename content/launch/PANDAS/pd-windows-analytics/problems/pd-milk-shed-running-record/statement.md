A dairy farm writes down how many litres of milk its shed gave, one number a day, in day order. The farmer wants two numbers next to every day.

**Write `milk_report(df, k)`.** `df` has one column `litres`, one row per day. Return a DataFrame with the same number of rows, in the same order, with two columns:

- `avg`: the average of `litres` over the last `k` days, today included. In the first days, when fewer than `k` days exist, average the days that exist.
- `best`: the largest `litres` of **all** days from the first one up to today.

The program prints `avg` with 4 decimals and `best` as a whole number.
