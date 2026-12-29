A city has `n` bus stops and `m` routes. **Find the smallest number of rides from stop `1` to stop `n`.**

- Each route is a **loop** run by one company, and it passes some stops.
- One ride means: board a route at one of its stops and get off at any of its stops. You may even go the full loop and get off where you boarded.
- **Two rides in a row must not be of the same company.** The first ride can be of any company.
- Walking between stops is not possible.

If it cannot be done, the answer is `-1`. If `n` is `1`, you are already there and the answer is `0`.

Write the function `minRides(n, routes)` (in Python and C: `min_rides`) that returns this number.
