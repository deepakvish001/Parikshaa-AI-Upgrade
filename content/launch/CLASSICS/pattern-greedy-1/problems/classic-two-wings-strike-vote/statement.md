The mess committee of a hostel has members from two wings, **Neem** and **Teak**. They sit in one line, written as a string: `N` is a Neem member and `T` is a Teak member.

They speak from the front to the back. After the last one, the turn comes back to the front, and this goes on round after round. On each turn, the member who speaks **strikes out one member of the other wing**. A struck member leaves for good and never speaks again. The game ends when only one wing is left.

Every member plays in the best way for their own wing: if some choice lets their wing be the one that is left, they make it.

**Which wing is left at the end?**

Write the function `lastWing(line)` (in Python and C: `last_wing`) that returns `Neem` or `Teak`.
