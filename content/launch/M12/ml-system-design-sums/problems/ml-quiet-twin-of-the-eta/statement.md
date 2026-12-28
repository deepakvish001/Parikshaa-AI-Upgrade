A cab app has a new model for the arrival time. For one day it runs **quietly** beside the old one: every ride is sent to both, riders see only the old answer. You get the log and must name the first fault, or say the model is ready.

For ride $i$ the log holds its `zone`, the `truth`, the `old` and the `new` answer (all in seconds) and `ms`, the time the new model took. When the new model never answered, both `new` and `ms` are `-1`. An answer with `ms` above `deadline` came **late** and could not have been used. A ride is **lost** when its new answer is missing or late, else it is **usable**.

Work out:

- `share`: lost rides divided by all rides.
- `tail`: sort the `ms` of every answer that came, late ones too, $m$ of them; take the one at place $\lceil 0.95\, m \rceil$, counting from 1. It is `0` if none came.
- `old_err` and `new_err`: the mean of $|\text{answer} - \text{truth}|$ of each model, both over the **usable rides only**. Both are `0` if there is no usable ride.
- For each zone with at least `least` usable rides, its `gap`: the new mean error minus the old one, on the usable rides of that zone. Report the zone with the largest gap (the smallest number on a tie) and that gap; `-1` and `0` if no zone has enough rides.

The verdict is the **first** line that is true:

1. `LOST`: `share` is more than `lost_max` percent.
2. `SLOW`: `tail` is more than `slow_max`.
3. `WORSE`: `new_err` is more than `old_err`.
4. `ZONE`: the reported gap is more than `gap_max`.
5. `READY`.

**Write `read_shadow(zone, truth, old, new, ms, deadline, lost_max, slow_max, gap_max, least)`.** The first five are 1-D integer arrays. Return `(verdict, share, tail, old_err, new_err, worst_zone, gap)`.
