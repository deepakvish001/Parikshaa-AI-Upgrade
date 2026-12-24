Meena has a parcel at point `a` of a city. Her bike is about to break down, so another rider, Farhan, who is at point `b`, will take the parcel to the customer at point `c`. The city has `n` points and `m` two-way streets, each with a riding time in minutes.

Both riders start at minute `0` and take fastest routes. They meet at some point `x`: **whoever arrives first waits**. Once both are there, Farhan takes the parcel and rides to `c`. The point `x` can be any point, including `a`, `b` or `c`.

**Find the earliest minute at which the parcel can reach `c`, and the meeting point `x`.** If several points give the earliest minute, take the smallest number. If it cannot be done, the answer is `-1`.

Write the function `handover(n, streets, a, b, c)`, where each street is `(u, v, minutes)`. It returns the minute and the point, or an empty list if impossible.
