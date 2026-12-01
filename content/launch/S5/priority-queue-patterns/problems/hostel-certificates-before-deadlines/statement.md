Ananya stays in a girls' hostel in Pune, and in the summer break she wants to earn online certificates. There are `n` free courses. Course `i` needs `d[i]` full days of study, and its portal closes at the end of day `e[i]`: to get the certificate, she must **finish** the course on day `e[i]` or earlier.

She studies one course at a time, from day 1 on, and she does not stop a course in the middle. So if she has already spent `T` days on earlier courses, the next course of `d` days takes days `T + 1` to `T + d` and finishes on day `T + d`. She may take the courses in any order, and she may skip any course. Each course counts once.

**For each summer, print the largest number of certificates Ananya can earn, and the fewest total days of study among all the plans that earn that many.** If no course can be finished in time, print `0 0`.

Finishing a course exactly on day `e[i]` is in time. A course with `d[i] > e[i]` can never be finished.

There are `t` summers (test cases). Write the function `bestPlan(d, e)` (in Python and C: `best_plan`) that returns the two numbers for one summer. A summer can have up to `10^5` courses, so trying every set of courses, or a table over every count of courses, is too slow.
