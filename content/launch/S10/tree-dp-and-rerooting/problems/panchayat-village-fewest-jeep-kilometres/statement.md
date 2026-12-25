A hill block has `n` villages joined by `n - 1` roads. You can go from any village to any other. Road `i` joins villages `u[i]` and `v[i]` and is `len[i]` km long.

One meeting will be held in one of the villages, and `people[x]` persons of village `x` will go to it. Everybody takes the only route to the meeting village. On each road, all the persons who must cross that road are packed into as few jeeps as possible. A jeep has `k` seats. It does not matter where they started: they may change jeeps at every village. One jeep crossing a road of length `len` costs `len`. Only the trip to the meeting is counted.

**Find the village where the meeting costs the least, and that cost.** If several villages give the same least cost, take the one with the smallest number.

Write the function `meetingVillage(n, k, people, u, v, len)` (in Python and C: `meeting_village`) that returns the village and the cost.
