A bag moves through a long baggage hall that is cut into zones `1, 2, ..., m` in one line. A tracker is meant to write the zone of the bag once every second, for `n` seconds. In one second the bag **stays in its zone or moves to the next or previous zone**.

The tracker missed some seconds and wrote `0` for them.

**Count the seconds at which the zone of the bag is certain.** A second is certain if every possible true journey that agrees with the log has the bag in the same zone at that second. Seconds that were written down count too. If no journey agrees with the log, the answer is `-1`.

Write the function `certainSeconds(n, m, log)` (in Python and C: `certain_seconds`).
