A speed camera stands on the highway near the Sunrise Public School gate. Every vehicle that passes it is checked. If a vehicle goes **faster than the speed limit**, the camera rings an alarm in the traffic police booth.

Havaldar Pinto wants to know, for every day, **how many times the alarm rang that day**.

The camera software is already written around three pieces:

- a **global counter** `rings`, which every function can see;
- `newDay()`, called at the start of every day: it must set `rings` back to `0`;
- `ring(speed, limit)`, called once for every vehicle: it must add `1` to `rings` when `speed > limit`.

**Write `newDay` and `ring`.** The program around them reads the days, calls `newDay()` once per day and `ring(speed, limit)` once per vehicle, and then prints `rings` for that day.

A vehicle at **exactly** the limit does not ring the alarm. A day where nobody is too fast prints `0`.
