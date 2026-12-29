`n` halls form a tree. Hall `1` is the entrance, and every other hall `i` has one passage to a hall `p_i` with a smaller number. Walking through one passage takes 1 step.

There are `q` evening shifts. In each, `k` volunteers stand in `k` **different** halls and all walk to one meeting hall, which can be **any** hall.

**For each shift, find the smallest possible total number of steps of all `k` volunteers, and how many halls give that smallest total.**

Each shift is independent.

Write the function `meetingHalls(n, parent, groups)` (in Python and C: `meeting_halls`) that returns these two numbers for every shift.
