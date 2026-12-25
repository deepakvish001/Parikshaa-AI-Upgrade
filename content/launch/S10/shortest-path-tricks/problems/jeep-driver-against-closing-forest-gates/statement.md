A jeep driver starts at village `1` and must reach village `n`. Each road joins two villages, can be driven both ways and takes `w` minutes. There is a gate at **each end of every road**.

A grumpy gatekeeper wants to delay the driver. **Each time the jeep arrives at a village** (and also at the start), before the driver chooses a road, the gatekeeper may shut some of the gates at that village. A shut gate blocks only the way out of this village along that road. The driver sees which gates are shut and then takes any road whose gate here is still open. The gates open again when the jeep leaves.

Over the whole trip the gatekeeper can shut **at most `K` gates in total**. Shutting one gate once costs him one of the `K`, also if it is the same gate as before. He chooses when to use them, knowing everything. If every road of the village is shut, the driver is stuck for good.

**Find the smallest time `T` such that the driver can surely reach village n within `T` minutes, whatever the gatekeeper does.** If the gatekeeper can keep him from ever arriving, or can make the time as large as he likes, the answer is `-1`. The trip ends as soon as the jeep reaches village `n`.

Write the function `guaranteedTime(n, closures, roads)` (in Python and C: `guaranteed_time`) that returns this time. `closures` is `K`.
