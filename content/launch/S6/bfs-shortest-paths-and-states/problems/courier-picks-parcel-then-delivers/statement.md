**Find the fewest minutes to go from junction `1` to the shop at junction `s`, and then to the customer at junction `h`.** If the trip cannot be done, the answer is `-1`.

- The city has `n` junctions and `m` two-way roads.
- Riding one road takes exactly 1 minute.
- The rider first collects a parcel at the shop, then delivers it. Any junction and road may be used as often as needed.

Write `fewestMinutes(n, roads, s, h)` (in Python and C: `fewest_minutes`) that returns this number.
