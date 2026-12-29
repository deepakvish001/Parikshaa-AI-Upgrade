**Find the total number of minutes that all students together spend waiting after finishing.**

`n` students sit on one long bench with a wall at one end, so **the only way out is at the left end**. Student `1` sits next to the way out and student `n` next to the wall.

- Student `i` finishes writing at minute `t[i]`.
- A student leaves at the first minute at which the student has finished **and** everyone between that student and the way out has left.
- Walking out takes no time.

Write the function `totalWaiting(t)` (in Python and C: `total_waiting`) that returns the total.
