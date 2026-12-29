You get the points scored on each day, in order. Points can be **zero or negative**. A day is a **record day** when its points are **strictly more than the points of every earlier day**. Day 1 is always a record day.

**Which days set a new record?**

Write the function `recordDays(s)`. It gets the points of each day, in order. It returns a **new list** with the record days, numbered from 1.

Print how many record days there are, and then the day numbers.

- A day that only **equals** the best earlier score is **not** a record day.
- Points can be negative, so the list still starts with day 1 when every score is below 0.
