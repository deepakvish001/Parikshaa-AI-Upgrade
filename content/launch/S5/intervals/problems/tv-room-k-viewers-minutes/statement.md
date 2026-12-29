You are given the times at which `n` students watched TV in one room. Find the peak crowd, and for how long at least `k` students were there.

Student `i` watches from minute `l` up to minute `r`: they are in the room during minute `l` and leave the moment minute `r` starts. If one student leaves at minute 10 and another arrives at minute 10, they are never in the room together.

- **peak**: the largest number of students in the room in the same minute;
- **crowded minutes**: how many minutes had **at least `k`** students.

**For each evening, print the peak and the crowded minutes** (`0` if no minute has `k` or more students).

Write the function `crowdReport(views, k)` (in Python and C: `crowd_report`) that returns both numbers for one evening. An evening can have `5 · 10^4` students, so counting the students for every piece of time one by one is too slow.
