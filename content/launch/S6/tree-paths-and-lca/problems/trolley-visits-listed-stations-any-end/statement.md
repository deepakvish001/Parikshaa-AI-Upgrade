A hill railway has the shape of a binary tree of stations, each with its own code. Neighbouring stations are joined by one section of track.

An inspector starts his trolley at station `s`. He has a list of `k` stations to inspect. He may visit them in **any order**, ride a section as often as he needs, and stop **wherever the last inspection is**: he need not return to `s`.

**Find the fewest sections he has to ride.**

Write the function `shortestRide(root, s, wanted)` (in Python and C: `shortest_ride`) that returns this number.
