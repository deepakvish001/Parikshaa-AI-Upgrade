`n` satellites are joined by `n - 1` laser links, so there is exactly one route between any two. Satellite `i` produces `w_i` units of data per hour.

Control software runs on one satellite, and only a satellite with a large dish can run it. If it runs on `s`, all data flows towards `s`. The **load** of a link of `s` is the total data of all satellites whose route to `s` uses that link. The **strain** of `s` is the largest load among its links (`0` if it has none). The own data of `s` uses no link.

**Choose the satellite with a dish that has the smallest strain.** If several are equal, take the smallest number.

Write the function `best_station(n, w, dish, links)` that returns the satellite and its strain.
