A city metro has `n` stations and `m` two-way tracks. Every station can be reached from every other one. Station `i` handles `w[i]` hundred passengers a day.

A station is a **choke station** if closing it alone (with all its tracks) leaves two other stations with no route between them. The **risk** of the metro is the sum of `w[i]` over all its choke stations.

The city has money for at most one new two-way track. It may join any two different stations, and it does not stop at any station in between.

**Find the smallest risk the metro can have after at most one new track is built.**

Write the function `leastRisk(n, w, links)` (in Python and C: `least_risk`) that returns this risk.
