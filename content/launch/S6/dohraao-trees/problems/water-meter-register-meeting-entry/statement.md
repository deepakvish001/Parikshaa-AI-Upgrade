A water office has a register of `n` meter numbers, all different, in the order they were added. It arranges them in a search tree: the first number is at the top. Each new number starts at the top and goes **left** if it is smaller than the number it meets and **right** if it is larger, until it finds an empty place.

To find a number, a clerk starts at the top and follows the same left and right rule. For two numbers `a` and `b` of the register, the two searches pass the same entries for a while and then part.

**For each question, print the last entry that both searches pass through.**

Write the function `meetingEntries(register, questions)` (in Python and C: `meeting_entries`) that returns one number for each question.
