A forest camp keeps a log of the drum at night. The log is a string `s` of lowercase letters, one letter for each beat.

A **phrase** is any non-empty run of neighbouring beats. The rangers call a phrase a **call** if they can find `k` places in the log where it is played, and **no beat is used by two of these places**. The places may touch each other. The phrase may also be played at other places; that does no harm.

**Count the different phrases that are calls.** Two phrases are different if their letters differ, wherever they are played.

Write the function `countCalls(s, k)` (in Python and C: `count_calls`) that returns the count.
