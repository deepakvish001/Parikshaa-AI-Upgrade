Kabir plays a fantasy cricket league on his phone. Every day his team gets points. A bad day can give **zero or even negative** points, because the app takes points away for ducks and dropped catches.

Kabir keeps a diary of his **record days**: a day is a record day when its points are **strictly more than the points of every earlier day**. Day 1 has no earlier day, so it is always a record day.

**On which days did Kabir set a new record?**

Write the function `recordDays(s)`. It gets the points of each day, in order. It returns a **new list** with the record days, numbered from 1.

Print how many record days there are, and then the day numbers.

- A day that only **equals** the best earlier score is **not** a record day.
- Points can be negative, so the list still starts with day 1 when every score is below 0.
