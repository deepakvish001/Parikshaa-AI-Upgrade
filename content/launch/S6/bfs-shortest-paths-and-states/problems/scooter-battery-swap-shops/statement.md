**Find the fewest minutes to ride from corner `1` to corner `n`.** If it cannot be done, the answer is `-1`.

- The city has `n` corners and `m` two-way lanes.
- Riding one lane takes 1 minute and uses 1 unit of battery.
- A full battery holds `b` units. You cannot ride a lane with an empty one. You start with a full battery.
- At `k` corners there is a swap shop. There you **may** swap your battery for a full one. A swap takes 1 minute.
- You may pass any corner and lane many times.

Write `fewestMinutes(n, lanes, shops, b)` (in Python and C: `fewest_minutes`) that returns this number.
