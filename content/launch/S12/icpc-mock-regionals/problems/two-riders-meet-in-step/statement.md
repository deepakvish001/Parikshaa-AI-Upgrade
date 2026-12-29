**For each of `q` questions `a b`, find the first day after which the two couriers could meet**, using the roads opened up to that day. Questions are separate from each other.

- There are `n` junctions and no roads at first. On day `i` (for `i = 1..m`) the two-way road `i` opens between junctions `u` and `v`.
- The couriers start at junctions `a` and `b`.
- Every minute **both** of them must ride along one open road to a neighbouring junction. Neither may wait.
- They meet if after the same number of minutes they are at the same junction. A meeting on a road does not count.
- A ride may use a road and a junction any number of times.

Write the function `meetingDays(n, roads, asks)` (in Python and C: `meeting_days`) that returns one answer for each question.
