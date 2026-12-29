Groups of students stand in a line, and a group never splits. Buses come one by one. When a bus with `c` seats arrives, groups board **from the front**, one at a time, while the whole front group fits in the free seats. As soon as the front group does not fit, the bus leaves; no group may jump ahead.

**For every bus, print how many students board it. After the last bus, print how many groups are still waiting.**

Keep the line as a queue of group sizes and write `boardBus(c)`, which boards a bus with `c` seats and returns the number of students who got on, and `groupsLeft()`, which returns the groups still in line. In Python and C the names are `board_bus` and `groups_left`. One bus can take more than `2^31` students: use 64-bit integers.
