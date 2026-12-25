A row in the exam hall has `n` students on one long bench. There is a wall at one end, so **the only way out is at the left end**. Student `1` sits next to the way out and student `n` sits next to the wall.

Student `i` finishes writing at minute `t[i]`. A student leaves at the first minute at which she has finished **and** every student between her and the way out has left. Walking out takes no time.

**Find the total number of minutes that all students together spend waiting after finishing.**

Write the function `totalWaiting(t)` (in Python and C: `total_waiting`) that returns the total.
