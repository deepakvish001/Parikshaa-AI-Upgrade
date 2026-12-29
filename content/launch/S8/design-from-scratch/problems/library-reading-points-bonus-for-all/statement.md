Design a points store where one operation adds a bonus to every current member at once.

A bonus goes to everyone who is a member at that moment. People who join later do not get old bonuses.

**Build the class `PointsBook`.**

- `join(id, points)` adds member `id` with that many points. If `id` is already a member, its points are replaced.
- `bonus(d)` adds `d` to the points of every current member.
- `get(id)` returns the member's points, or `-1` if `id` is not a member.
- `leave(id)` removes the member and returns the points it had, or `-1` if `id` is not a member.

The constructor takes nothing. `join` and `bonus` return nothing. The program prints what `get` and `leave` return.

In C the functions are `book_join`, `book_bonus`, `book_get`, `book_leave`.
