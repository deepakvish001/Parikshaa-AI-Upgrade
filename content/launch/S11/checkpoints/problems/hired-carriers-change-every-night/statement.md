For each night, find the largest number of fish boxes that can get from station `1` to station `n`.

- There are `m` own one-way links. Link `u v c` carries at most `c` boxes from station `u` to `v` in one night.
- There are also `k` hired one-way links. Their ends `u v` never change, but their capacities are new every night.
- Boxes may be split over different routes. Every box that reaches a middle station must leave it the same night.
- There are `q` nights. Night `j` lists `k` numbers: the capacities of the hired links, in order. The nights are independent.

Write the function `fishPerNight(n, links, hired, nights)` (in Python and C: `fish_per_night`). **Return the `q` answers.**
