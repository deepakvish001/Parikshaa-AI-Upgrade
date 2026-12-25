An office is split into `n` groups. Group `1` is the whole office. Every other group `i` sits directly inside one bigger group `parent[i]`. A group **contains** a person if the person's own group is that group, or lies inside it at any depth.

A meeting request lists the own groups of `k` invited people. The meeting is booked under one group, which must contain **at least `k - 1`** of these people. One person may stay outside and join as a guest.

**For every request, print the deepest group that can host it.** The depth of a group is the number of steps from it up to group `1`. If two groups of the same largest depth can host, take the smaller number. Two people may have the same own group.

Write the function `homeGroups(n, parent, teams)` (in Python and C: `home_groups`) that returns one group per request.
