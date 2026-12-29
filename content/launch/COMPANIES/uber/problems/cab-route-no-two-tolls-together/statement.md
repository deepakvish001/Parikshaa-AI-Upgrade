A city has `n` junctions and `m` **one-way** roads. Road `j` goes from `u` to `v` in `w` minutes; its type `t` is `1` for a toll road and `0` for a free road. **Find the least number of minutes from junction `1` to junction `n`, or `-1` if no allowed trip exists.**

- **Two toll roads must not be driven one right after the other.**
- You have **one pass** that breaks this rule **exactly at one point in the whole trip, or not at all**. So the trip has at most one place where a toll road is followed directly by a toll road. Three toll roads in a row already have two such places.
- Junctions and roads may be visited again.

Write the function `quickestTrip(n, roads)` (in Python and C: `quickest_trip`) that returns it.
