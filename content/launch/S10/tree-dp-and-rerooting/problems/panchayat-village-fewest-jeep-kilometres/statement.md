`n` villages are joined by `n - 1` roads, and you can go from any village to any other. Road `i` joins villages `u[i]` and `v[i]` and is `len[i]` km long.

A meeting is held in one village, and `people[x]` persons of village `x` go to it along the only route.

- On each road, all the persons who must cross it are packed into as few jeeps as possible. A jeep has `k` seats.
- People may change jeeps at every village, so it does not matter where they started.
- One jeep crossing a road of length `len` costs `len`.
- Only the trip to the meeting is counted.

**Find the village where the meeting costs the least, and that cost.** If several villages give the same least cost, take the one with the smallest number.

Write the function `meetingVillage(n, k, people, u, v, len)` (in Python and C: `meeting_village`) that returns the village and the cost.
