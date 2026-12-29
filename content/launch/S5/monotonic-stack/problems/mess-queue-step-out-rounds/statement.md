Students stand in a queue with heights `h[1], ..., h[n]`, front to back. In each round, **every student strictly shorter than the one just in front steps out, all at the same moment**. The gaps close and the next round starts. Equal height stays, and the front student never steps out.

The game ends at the first round in which nobody steps out. **For each line, print the number of rounds in which at least one student steps out.**

Write the function `roundsToSettle(h)` (in Python and C: `rounds_to_settle`) that returns this number for one line. Playing the rounds one by one is too slow for `10^5` students: use a stack.
