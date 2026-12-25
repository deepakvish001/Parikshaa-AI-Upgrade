The mess manager types the coupon register into the computer, **one line for each day**. A line holds the amounts of that day's coupons, separated by spaces. A negative amount is a refund. On a day when the mess was closed, the line is **empty**.

Nobody wrote down how many days there are. **The input just ends.**

**Write the function `read_days()`** that reads all of the input and returns a list with one item for each line: the list of the numbers on that line, as `int`. An empty line gives an empty list.

The program around it prints, for every day, the number of coupons and their total, and at the end the number of days and the total of everything.
