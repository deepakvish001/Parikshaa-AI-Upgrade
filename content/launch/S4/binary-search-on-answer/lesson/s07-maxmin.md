The mirror shape: you choose where things go, and the problem asks to **make the smallest gap, share or distance as large as possible**. Typical words: "the largest possible minimum", "as far apart as possible", "the fairest share for the worst-off".

Write it as a last true: **"can every gap be at least d?"** A smaller d only makes this easier, so the row is T...T F...F, and we want the **last true**: `ans = mid; lo = mid + 1` on a true mid.

**Tea stalls.** A highway runs from km 0 to km 100, with toll plazas at both ends that must stay. Tea stalls stand at km `21 8 40 63 55 85`. The highway office may close at most k = 2 stalls, and wants the closest 2 neighbours on the road (plazas included) to be as far apart as possible.

- **Decision:** can we close at most 2 stalls so that every gap is at least d?
- **Check:** sort the stalls and walk from km 0. Keep a stall if it is at least d from the last thing you kept; otherwise close it and count 1. At the end, if the plaza at km 100 is closer than d to the last kept stall, close that stall too and count 1 more.
- **Why the greedy is right:** keeping the first stall that is far enough is never worse. Any plan that closes it instead and keeps a later one can swap the 2: the stall we keep is earlier, so the gap after it only gets longer. This is again the exchange argument.
- **Range:** `lo = 1`, because the stalls stand at different whole km, so d = 1 needs no closing; `hi = 100`, the whole road, since no gap can be longer.

| d | 13 | 14 | 15 | 16 | 17 |
|---|---|---|---|---|---|
| closings needed | 2 | 2 | 2 | 3 | 3 |

So the answer is 15: close the stalls at 8 and 63, and the road reads 0 21 40 55 85 100. Worked example 4 reads 3 highways from its input, prints each answer, and checks it with a brute force that tries every set of at most k stalls to close.

The same shape covers placing c cows in stalls as far apart as possible, cutting a sweet bar into parts where your part is the least sweet one, or raising the lowest wall with a budget of bricks. The check is "**take the first place that is good enough, then move on**", or "**how much does it cost to lift everything to d?**".

> **Note:** Do not mix up the 2 patterns' moves. In "minimise the maximum" a true mid sends you **left** (`hi = mid - 1`). In "maximise the minimum" a true mid sends you **right** (`lo = mid + 1`). Write the F and T row on paper first, and the move follows from it.
