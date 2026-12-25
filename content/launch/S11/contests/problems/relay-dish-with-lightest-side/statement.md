A constellation has `n` satellites joined by `n - 1` laser links, so there is exactly one route between any two of them. Every hour satellite `i` produces `w_i` units of data.

The control software runs on one satellite. Only a satellite with a large dish can run it. If it runs on satellite `s`, all data flows towards `s` and reaches it through the links of `s`. The **load** of a link of `s` is the total data of all satellites whose route to `s` uses that link. The **strain** of `s` is the largest load among its links (`0` if it has no link). The own data of `s` uses no link.

**Choose the satellite with a dish that has the smallest strain.** If several are equal, take the one with the smallest number.

Write the function `best_station(n, w, dish, links)` that returns the satellite and its strain.
