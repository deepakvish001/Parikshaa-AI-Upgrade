A film studio has `n` crews. Each crew offers **two time slots**, slot A and slot B, and must be given exactly one of them. A slot `s t` takes every minute from `s` to `t`, both ends included.

A crew is either **loud** or **quiet**. A loud shoot spoils every other shoot that runs at the same time. So **a chosen slot of a loud crew must not share any minute with the chosen slot of any other crew**. Two quiet crews may share as many minutes as they like. The two slots of one crew may overlap, as only one is used.

**Choose a slot for every crew**, or say that it cannot be done.

Write the function `bookSlots(n, crews)` (in Python and C: `book_slots`). Each crew is `(s1, t1, s2, t2, loud)`. Return a string of `n` letters `A` or `B`, or an empty string if there is no way.
