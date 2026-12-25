`n` students stand in a queue outside the hostel mess. Student `i` lives in wing `w[i]`. The mess manager fills tables from the front of the queue: each table takes the **next few students**, and every student is seated.

A table is allowed only if:

- it has **at least 2** students, so that nobody eats alone; and
- **no two of its students live in the same wing**, so that people make new friends.

**Count the different seating plans.** Two plans are different if some table starts at a different place in the queue. The count can be very large, so give it modulo `1000000007`.

Write the function `seatingPlans(w)` (in Python and C: `seating_plans`) that returns this count.
