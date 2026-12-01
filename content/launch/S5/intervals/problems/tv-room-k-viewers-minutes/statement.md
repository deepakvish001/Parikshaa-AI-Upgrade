The common room of a hostel in Bhopal has one TV. On a match evening, `n` students come to watch. Student `i` watches from minute `l` up to minute `r`: they are in the room during minute `l`, and they leave at the moment minute `r` starts. If one student leaves at minute 10 and another arrives at minute 10, they are never in the room together.

Kulkarni sir, the warden, worries about crowds. For each evening he asks two things:

- the **peak**: the largest number of students in the room at the same minute;
- the **crowded minutes**: how many minutes had **at least `k`** students in the room.

**For each evening, print the peak and the crowded minutes.** If no minute has `k` or more students, the crowded minutes are `0`.

Write the function `crowdReport(views, k)` (in Python and C: `crowd_report`) that returns both numbers for one evening. An evening can have `5 · 10^4` students, so counting the students for every piece of time one by one is too slow.
