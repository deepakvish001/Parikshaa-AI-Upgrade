Kavya lives in a college hostel in Pune. Her phone company offers her two data plans for the next month of 30 days:

- the **daily plan** costs `d` rupees for **each day on which she uses data**. A day without data costs nothing;
- the **monthly plan** costs `m` rupees for all 30 days, whether she uses data or not.

Kavya has already made her timetable, so she knows the days. For each day `i` from 1 to 30 she writes `1` if she will use data on that day and `0` if she will not (on those days she is at home on Wi-Fi).

**Which plan is cheaper, and how much does it cost?**

Write the function `choosePlan(d, m, used)`. It gets the two prices and the array `used` of 30 values, and returns two things: the cost of the cheaper plan and its name, `DAILY` or `MONTHLY`. If both plans cost exactly the same, return that cost and the name `SAME`. The program around it reads the input and prints the cost and the name on one line.

If Kavya uses data on no day at all, the daily plan costs 0, so the answer is `0 DAILY`. The prices can be large: the daily bill can reach `3 × 10^10`, which does not fit in a 32-bit `int`.
