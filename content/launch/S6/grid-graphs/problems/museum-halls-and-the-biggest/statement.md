**Find how many halls there are, and how many tiles the biggest hall has.**

- A floor plan is a grid of `n` rows and `m` columns. `.` is a floor tile and `#` a wall tile.
- A visitor can step from a floor tile to another that shares a side with it: up, down, left or right.
- A **hall** is a largest group of floor tiles in which every tile can be reached from every other.

Write `hallSummary(plan)` (in Python and C: `hall_summary`) that returns these two numbers.
