**Find the earliest minute at which a parcel can reach point `c`, and the meeting point `x`.** If it cannot be done, the answer is `-1`.

- Meena has the parcel at point `a`, and Farhan is at point `b`. The city has `n` points and `m` two-way streets, each with a riding time in minutes.
- Both start at minute `0` and take fastest routes. They meet at some point `x`: **whoever arrives first waits**.
- Once both are there, Farhan takes the parcel and rides to `c`.
- `x` can be any point, including `a`, `b` or `c`. If several points give the earliest minute, take the smallest number.

Write `handover(n, streets, a, b, c)`, where each street is `(u, v, minutes)`. It returns the minute and the point, or an empty list if impossible.
