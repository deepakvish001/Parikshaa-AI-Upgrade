There are `n` crews; each offers slot A and slot B and must be given exactly one. A slot `s t` takes every minute from `s` to `t`, both ends included. A crew is **loud** or **quiet**.

**Choose a slot for every crew so that a chosen slot of a loud crew shares no minute with the chosen slot of any other crew**, or say that it cannot be done.

- Two quiet crews may share as many minutes as they like.
- The two slots of one crew may overlap, as only one is used.

Write the function `bookSlots(n, crews)` (in Python and C: `book_slots`). Each crew is `(s1, t1, s2, t2, loud)`. Return a string of `n` letters `A` or `B`, or an empty string if there is no way.
