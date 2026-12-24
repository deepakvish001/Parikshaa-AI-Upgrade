There are `n` islands and `m` ferry companies. Company `i` has a list of **pick-up** islands and a list of **drop** islands. In one ride with it you board at any of its pick-up islands and get off at any of its drop islands. You cannot ride the other way. An island can be in both lists.

Asha lives on island `s` and Bela on island `t`. They want to meet on one island. Each travels alone, so their ride counts are separate, and a friend already there needs 0 rides.

**Choose the island where the larger of the two ride counts is as small as possible.** If several islands tie, take the smallest number. Give that ride count and the island. If there is no island both can reach, the answer is `-1`.

Write the function `meetPoint(n, companies, s, t)` (in Python and C: `meet_point`), where each company is a pair (pick-ups, drops). It returns (rides, island), or an empty result when they cannot meet.
