**Find a circle of all `n` members for today.** Under these rules it always exists. If there are several, print any one of them.

- Some pairs of members are friends.
- Any two neighbours in the circle must be friends today.
- There are `q` pairs of **partners**, and the two partners of a pair must sit side by side. Partners are always friends.
- One member can have at most two partners, and the partner pairs never close a ring.
- A promise about the input: if two members who are not friends have friend counts adding to at least `n + q`, they can be introduced and become friends. Doing this one introduction after another, **all members become friends of each other** in the end.
- Today none of these introductions has happened.

Write the function `seatCircle(n, friends, partners)` (in Python and C: `seat_circle`) that returns the members in the order of the circle.
