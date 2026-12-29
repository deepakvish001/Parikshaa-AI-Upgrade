You get the speeds of vehicles for several days, and a speed limit. A vehicle going **faster than the speed limit** rings an alarm. **For every day, print how many times the alarm rang that day.**

The code is already written around three pieces:

- a **global counter** `rings`, which every function can see;
- `newDay()`, called at the start of every day: it must set `rings` back to `0`;
- `ring(speed, limit)`, called once for every vehicle: it must add `1` to `rings` when `speed > limit`.

**Write `newDay` and `ring`.** The program around them reads the days, calls `newDay()` once per day and `ring(speed, limit)` once per vehicle, and then prints `rings` for that day.

A vehicle at **exactly** the limit does not ring the alarm. A day where nobody is too fast prints `0`.
