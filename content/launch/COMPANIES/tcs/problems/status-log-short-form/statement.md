A machine in a textile unit writes one letter every second. The letter is its state. A small letter is a normal second and a capital letter is a second with a warning. Simran, the shift engineer, wants a shorter log.

A **run** is a longest block of neighbouring positions with the same letter, where `a` and `A` count as the same letter. Each run is written like this:

1. If any letter of the run is a capital, the whole run is written in capital. Otherwise it is written in small.
2. The run is cut from the left into groups of `9`. The last group holds what is left.
3. A group of `3` or more is written as its size and then the letter. A group of `1` or `2` is written as the letter itself, once or twice.

For example, a run of eleven `b` becomes `9bbb`.

**Print the shorter log.** Write the function `shortLog(log)` (in Python and C: `short_log`) that returns it.
