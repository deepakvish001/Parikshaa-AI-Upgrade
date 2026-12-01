At Vivekananda hostel, the students stand in one queue outside the mess before the Sunday special lunch, from the front to the back. Their heights are `h[1], ..., h[n]`. The mess warden, Mr Bhosle, wants a neat queue for the hostel magazine photo: nobody should be shorter than the student just in front of them.

So he plays a game in rounds. In each round, **every student who is strictly shorter than the student standing just in front of them steps out of the line, all at the same moment**. Then the gaps close up, and the next round starts with the new line. A student with the same height as the one in front stays. The student at the front never steps out.

The game ends at the first round in which nobody steps out.

**For each line, print the number of rounds in which at least one student steps out.**

Write the function `roundsToSettle(h)` (in Python and C: `rounds_to_settle`) that returns this number for one line. Playing the rounds one by one is too slow for a line of `10^5` students; use a stack.
