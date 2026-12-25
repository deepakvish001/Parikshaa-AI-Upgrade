A ropeway network has `n` stations. Station `1` is the base. Every other station `u` is joined by one span to `parent[u]`, so the network is a tree.

An inspector checks one new station each day. On day 1 she checks station `1`. From then on she goes deeper: **once she steps into a branch, she checks every station of that branch before any station outside it**. At every station she is free to choose which unchecked branch to enter first. Walking back costs no day.

For example, if the base has two branches, she does one of them completely and then the other; she picks which one comes first.

**Find every day number on which station `v` can be checked**, over all the orders she may choose.

Write the function `arrivalDays(n, parent, v)` (in Python and C: `arrival_days`) that returns these day numbers in increasing order.
