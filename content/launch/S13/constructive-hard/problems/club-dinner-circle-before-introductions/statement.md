A chess club in Jabalpur has `n` members. Some pairs of members are friends. Today the club eats together, and all `n` members sit in one circle. Two rules hold:

- any two neighbours in the circle must be friends today;
- there are `q` pairs of **partners**, and the two partners of a pair must sit side by side. Partners are always friends. One member can have at most two partners, and the partner pairs never close a ring.

For next week, secretary Meena has made a plan of introductions. If two members are not friends yet, and the numbers of their friends at that moment add up to at least `n + q`, she can introduce them, and they become friends. She has checked that in this way, one introduction after another, **all members become friends of each other** in the end. But today none of these introductions has happened.

**Find a circle for today.** Under these rules it always exists. If there are several, print any one of them.

Write the function `seatCircle(n, friends, partners)` (in Python and C: `seat_circle`) that returns the members in the order of the circle.
