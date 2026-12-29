Find the largest number of students inside at the same time, and the first minute it happens.

There are `n` visits. Visit `i` says that a student entered at minute `in` and left at minute `out`. The student is inside from minute `in` up to, but not including, minute `out`. So a student who leaves at the same minute another enters is never inside together with them.

**Return the largest number of students inside at the same time, and the first minute at which that many are inside.**

Write the function `fullest(visits)` that returns the number and the minute.
