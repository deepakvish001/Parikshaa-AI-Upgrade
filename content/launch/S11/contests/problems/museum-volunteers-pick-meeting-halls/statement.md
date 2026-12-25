A sky museum has `n` halls. Hall `1` is the entrance. Every other hall `i` has one passage to a hall `p_i` with a smaller number, so there is exactly one route between any two halls. Walking through one passage takes 1 step.

There are `q` evening shifts. In each shift, `k` volunteers stand in `k` **different** halls, and they all walk to one meeting hall. The meeting hall can be **any** hall of the museum.

**For each shift, find the smallest possible total number of steps of all `k` volunteers, and how many halls give that smallest total.**

Each shift is independent.

Write the function `meetingHalls(n, parent, groups)` (in Python and C: `meeting_halls`) that returns these two numbers for every shift.
