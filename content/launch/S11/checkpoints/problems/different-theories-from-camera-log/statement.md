Inspector Kabir has a camera log of a thief's movements. It lists `n` place codes in the order in which the cameras saw them. Some sightings may be false, so Kabir builds **theories**. To build a theory he keeps at least one entry of the log, drops the rest, and reads the kept place codes in their order.

A theory is **sensible** if no two neighbouring codes in it are equal, because the thief never "moves" from a place to the same place.

Two theories are the same if they read the same list of codes, even if they keep different entries of the log.

**Count the different sensible theories.** The count can be huge, so give it modulo `1000000007`.

Write the function `countTheories(n, log)` (in Python and C: `count_theories`).
