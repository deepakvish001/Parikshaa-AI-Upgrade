Bhola the porter starts at village `1` with his mule. He must first pick up a prasad parcel at the temple village `p` and then deliver it to village `n`. Hill paths can be walked both ways, and each takes some minutes. Two villages may have more than one path between them.

The mule will not turn around. **After walking a path, the very next path cannot be that same path.** This also holds at the temple and at village `n`. Another path between the same two villages is a different path and is allowed. Villages and paths may be used again later.

Reaching village `p` picks up the parcel, with no extra time; if `p` is 1, he has it from the start. Passing village `n` without the parcel does not end the trip.

**Find the fewest minutes to finish the trip**, or `-1` if it cannot be done.

Write the function `quickestTrip(n, temple, paths)` (in Python and C: `quickest_trip`) that returns this time.
