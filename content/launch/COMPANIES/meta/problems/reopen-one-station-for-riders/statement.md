A metro has `n` stations and `m` links. Station `i` has `w[i]` daily riders. Trains cannot stop at or pass through a closed station. **Find which one closed station to reopen, and the largest zone value after that.**

- A **zone** is a largest set of open stations that can all reach each other through links and open stations. Its value is the total riders of its stations.
- At most one closed station can be reopened.
- Reopen a station only if the zone it lands in gets a value strictly larger than the largest value of today.
- If several stations give the same best value, take the smallest number.
- If no reopening helps, the station is `0` and the value is today's largest (`0` if every station is closed).

Write the function `reopenStation(n, w, is_open, links)` (in Python and C: `reopen_station`) that returns the station and the value.
