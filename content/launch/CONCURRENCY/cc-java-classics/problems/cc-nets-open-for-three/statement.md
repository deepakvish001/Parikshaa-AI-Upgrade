**Write the class `NetGate`** with `int batter()` and `int bowler()`. Player threads wait at the gate until a group of **exactly 2 batters and 1 bowler** is complete. Each call returns only when the caller's group is complete, and returns the group number: `1`, `2`, `3` and so on.

Groups are filled **in the order of arrival**. The first two batters and the first bowler form group 1, the next two batters and the next bowler form group 2, and so on. A player who is not yet in a complete group keeps waiting, even while other groups go in.

The program around the class is written for you. It sends one player at a time and prints who got in.
