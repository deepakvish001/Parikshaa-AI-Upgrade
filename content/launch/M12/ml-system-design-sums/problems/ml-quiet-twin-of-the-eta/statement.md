A new arrival-time model ran in **shadow** beside the old one: every ride went to both, riders saw only the old answer. Name the first fault in the log, or say the model is ready.

**Write `read_shadow(zone, truth, old, new, ms, deadline, lost_max, slow_max, gap_max, least)`.** The first five are 1-D integer arrays, one entry per ride: `zone`, `truth`, `old` and `new` answers in seconds, and `ms`, the new model's time. If it never answered, `new` and `ms` are `-1`. An answer with `ms` above `deadline` is **late**. A ride is **lost** if its new answer is missing or late, else **usable**.

- `share`: lost rides / all rides.
- `tail`: sort the `ms` of every answer that came, late ones too, $m$ of them; take the one at place $\lceil 0.95\, m \rceil$, from 1. `0` if none came.
- `old_err`, `new_err`: mean $|\text{answer} - \text{truth}|$ of each model over **usable rides only**; `0` if there are none.
- For each zone with at least `least` usable rides, `gap` = new mean error minus old, on that zone's usable rides. Report the zone with the largest gap (tie: smallest number) and its gap; `-1` and `0` if no zone qualifies.

The verdict is the **first** true line:

1. `LOST`: `share` is more than `lost_max` percent.
2. `SLOW`: `tail` is more than `slow_max`.
3. `WORSE`: `new_err` is more than `old_err`.
4. `ZONE`: the reported gap is more than `gap_max`.
5. `READY`.

**Return `(verdict, share, tail, old_err, new_err, worst_zone, gap)`.**
