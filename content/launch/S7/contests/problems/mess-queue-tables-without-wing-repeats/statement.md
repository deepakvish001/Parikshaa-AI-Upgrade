Count the ways to seat a queue at tables, modulo `1000000007`.

- `n` students stand in a queue. Student `i` lives in wing `w[i]`.
- Each table takes the **next few students**, and every student is seated.
- A table needs **at least 2** students.
- **No two students at one table live in the same wing**.
- Two plans are different if some table starts at a different place in the queue.

**Return the number of seating plans modulo `1000000007`.**

Write the function `seatingPlans(w)` (in Python and C: `seating_plans`) that returns this count.
