Students of many hostels eat at one mess counter. Student `i` (numbered in order of arrival) comes at minute `a[i]` and lives in hostel `h[i]`.

The counter hands out **one plate per minute**. At every whole minute `t`:

1. all students with arrival minute `t` join the waiting crowd,
2. then, if anyone is waiting, one plate is given at minute `t`.

The counter is fair to hostels, not to people. Among the hostels that have someone waiting, it picks the hostel that has received the **fewest plates so far today**. If several hostels are equal, it picks the one whose longest waiting student has the **smallest student number**. That student of the chosen hostel gets the plate.

A hostel's plate count never goes back to zero, even when nobody of that hostel is waiting.

**Find the minute at which each student gets a plate.**

Write the function `serveMinutes(a, h)` (in Python and C: `serve_minutes`) that returns the minutes in the order of the students.
