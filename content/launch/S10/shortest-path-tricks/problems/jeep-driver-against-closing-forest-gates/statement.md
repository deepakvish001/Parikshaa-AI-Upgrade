**Find the smallest time `T` such that a jeep can surely get from village `1` to village `n` within `T` minutes, whatever a gatekeeper does.** If the gatekeeper can stop it from ever arriving, or make the time as large as they like, the answer is `-1`.

- Each road joins two villages, works both ways and takes `w` minutes.
- There is a gate at **each end of every road**.
- **Each time the jeep arrives at a village** (also at the start), the gatekeeper may first shut some gates there.
- A shut gate blocks only the way out of this village along that road.
- The driver sees the shut gates and takes any road whose gate here is open.
- Gates open again when the jeep leaves.
- In total the gatekeeper can shut **at most `K` gates**. Each shutting counts, even of a gate shut before. The gatekeeper knows everything and chooses when.
- If every road of the village is shut, the driver is stuck for good.
- The trip ends when the jeep reaches village `n`.

Write the function `guaranteedTime(n, closures, roads)` (in Python and C: `guaranteed_time`) that returns this time. `closures` is `K`.
