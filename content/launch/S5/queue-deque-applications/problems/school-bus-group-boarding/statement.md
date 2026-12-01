For the class picnic to Lonavala, the students of a school in Pune stand in one line, in groups of friends. A group never splits: either all its students get on the same bus, or none of them do. The buses come one by one.

When a bus with `c` seats arrives, groups board **from the front of the line**, one group at a time, as long as the whole front group fits into the seats that are still free. As soon as the group at the front does not fit, the bus leaves. No group may jump ahead of the group in front of it, even if it would fit.

**For every bus, print how many students board it. After the last bus, print how many groups are still waiting.**

Keep the line as a queue of group sizes and write two functions:

- `boardBus(c)` lets the groups board a bus with `c` seats and returns the number of students who got on;
- `groupsLeft()` returns the number of groups still in the line.

In Python and C the names are `board_bus` and `groups_left`. One bus can take more than `2^31` students, so use 64-bit integers for seats and counts.
