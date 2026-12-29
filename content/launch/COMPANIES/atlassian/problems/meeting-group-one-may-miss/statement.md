For each request, find the deepest group that contains all invited people except possibly one. There are `n` groups. Group `1` is the whole office, and every other group `i` sits directly inside group `parent[i]`. A group **contains** a person if the person's own group is that group, or lies inside it at any depth.

A request lists the own groups of `k` invited people. The group chosen must contain **at least `k - 1`** of these people.

**For every request, print the deepest group that can host it.** The depth of a group is the number of steps from it up to group `1`. If two groups of the same largest depth can host, take the smaller number. Two people may have the same own group.

Write the function `homeGroups(n, parent, teams)` (in Python and C: `home_groups`) that returns one group per request.
