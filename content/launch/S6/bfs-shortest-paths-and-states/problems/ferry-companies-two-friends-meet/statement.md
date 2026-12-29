Asha starts on island `s` and Bela on island `t`. **Choose the island where the larger of their two ride counts is as small as possible**, and give that ride count and the island.

- There are `n` islands and `m` ferry companies.
- Company `i` has a list of **pick-up** islands and a list of **drop** islands. In one ride you board at any of its pick-up islands and get off at any of its drop islands, never the other way. An island can be in both lists.
- Each friend travels alone, so their ride counts are separate. A friend already there needs 0 rides.
- If several islands tie, take the smallest number.

If there is no island both can reach, the answer is `-1`.

Write `meetPoint(n, companies, s, t)` (in Python and C: `meet_point`), where each company is a pair (pick-ups, drops). It returns (rides, island), or an empty result when they cannot meet.
