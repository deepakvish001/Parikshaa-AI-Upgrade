A city metro has `n` stations and `m` track links. Station `i` has `w[i]` daily riders. Because of repair work some stations are closed, and trains cannot stop at or pass through a closed station.

A **zone** is a largest set of open stations that can all reach each other through links and open stations. Its value is the total number of riders of its stations.

The city can reopen **at most one** closed station. After that, the city cares only about the zone with the largest value.

**Find which station to reopen and that largest value.** Reopen a station only if the zone it lands in gets a value strictly larger than the largest value of today. If several stations give the same best value, take the smallest number. If no reopening helps, the station is `0` and the value is today's largest (`0` if every station is closed).

Write the function `reopenStation(n, w, is_open, links)` (in Python and C: `reopen_station`) that returns the station and the value.
