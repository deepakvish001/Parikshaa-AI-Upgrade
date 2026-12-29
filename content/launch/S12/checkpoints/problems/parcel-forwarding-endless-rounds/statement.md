**Each office `x` forwards every parcel to office `(k * x) mod n`. Find how many different rounds there are, and the largest number of forwards a parcel can need before it first reaches an office that belongs to a round.**

- Offices are numbered `0, 1, ..., n - 1`. An office may send to itself.
- Parcels are never delivered, they only move on.
- A **round** is a group of offices that a parcel goes through again and again, forever, in the same order. An office that sends to itself is a round of one office.
- A parcel that starts inside a round needs 0 forwards.

You have `t` separate cases. Write the function `parcelRounds(n, k)` (in Python and C: `parcel_rounds`) that returns the two numbers for one case.
