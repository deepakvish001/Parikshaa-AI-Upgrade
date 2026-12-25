A city has `n` junctions and `m` **one-way** roads. Road `j` goes from junction `u` to junction `v` and takes `w` minutes. Its type `t` is `1` for a toll road and `0` for a free road.

A cab drives from junction `1` to junction `n`. The company rule says: **two toll roads must not be driven one right after the other**. The driver has **one pass** that lets them break this rule **exactly at one point in the whole trip, or not at all**. So the trip may have at most one place where a toll road is followed directly by a toll road. Three toll roads in a row already have two such places. Junctions and roads may be visited again.

**Find the least number of minutes for the trip.** If no allowed trip exists, the answer is `-1`.

Write the function `quickestTrip(n, roads)` (in Python and C: `quickest_trip`) that returns it.
