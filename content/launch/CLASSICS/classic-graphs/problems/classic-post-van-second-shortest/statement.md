A district has `n` post offices and `m` two-way roads between them. A mail van starts at office `1` and has to reach the head office `n`. Every morning the shortest route is given to the senior driver. The new driver must take a route that is **the next best one**.

**Find the smallest total length of a route from office `1` to office `n` that is strictly longer than the shortest distance.**

A route may use any office and any road as many times as it likes, in both directions. It may even pass through office `n`, go on, and come back. Every use of a road adds its length again. Two routes of the same length count as one length.

Write the function `secondRoute(n, roads)` (in Python and C: `second_route`) that returns this length, or `-1` if office `n` cannot be reached at all.
