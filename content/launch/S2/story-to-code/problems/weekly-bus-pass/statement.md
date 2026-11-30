Kiran manages the field staff of a small courier office in Bengaluru. The staff travel by city bus, and Kiran pays for every trip. The bus depot sells two things:

- a **ticket** for one trip, at `c` rupees;
- a **weekly pass** at `p` rupees, which covers **every trip of one calendar week**, however many there are.

The plan covers `n` days, numbered from 1. The calendar weeks are fixed: **days 1 to 7 are week 1, days 8 to 14 are week 2**, and so on. If `n` is not a multiple of 7, the **last week is short**: it has only the days that are left, and its pass still costs `p`.

For each week Kiran chooses one of the two: tickets for every trip of that week, or one pass. **What is the smallest total cost, and how many weeks use a pass?** If the tickets of a week cost exactly the same as the pass, Kiran buys tickets, so that week does not count as a pass week. A week with no trips costs 0.

Write it with three functions:

- `tripsInWeek(trips, w)` returns the total trips of week `w`, counted from 0 (days `7w` to `7w + 6` of the array, or fewer for the short last week);
- `cheapestTotal(trips, c, p)` returns the smallest total cost;
- `passWeeks(trips, c, p)` returns how many weeks use a pass.

The program around them reads the input and prints the two answers on one line. The prices are big, so the total needs a 64-bit integer.
