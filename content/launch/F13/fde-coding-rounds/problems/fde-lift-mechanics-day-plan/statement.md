A firm in Chennai looks after 900 lifts. Every morning the dispatcher, Mr. Karim, puts the calls on a wall with pins. He describes how he does it, and wants the program to do **the same**, so that he can check it by eye.

**Write `plan_day(calls, mechanics, travel)`.** Times are texts like `"09:30"`; `minutes("09:30")` gives `570` and `clock(570)` gives `"09:30"`, both are in the program already. `travel[a][b]` is the drive in minutes between two areas, the same both ways, also inside one area.

- A mechanic has `name`, `base` (an area), `skills`, `from` and `to`. He leaves his base at `from` at the earliest and must be **back at the base** by `to`.
- A call has `id`, `area`, `skill`, `minutes` (how long the work takes), `from` and `to` (the work must **begin** between these times, both included; it may end later) and `stuck` (`true`: somebody is in the lift).

**Which call first?** The stuck ones, then the others. Within each group the one with the earlier `to`, then `id` in alphabetical order. A placed call is never moved again.

**Who gets it?** Look at every mechanic with that skill and at **every gap in his day**: before his first call, between two calls, after the last one. In a gap the work begins as early as possible: not before the drive from the place before it is done, and not before the call's `from`. The gap works if that beginning is not after the call's `to`, and if after the work and the drive he is in time at his next call, or at his base. Choose

1. the earliest beginning;
2. if equal, the smaller **detour**: the drive to the call plus the drive onward, minus the direct drive between those two places;
3. if equal, the name first in the alphabet.

Return a dict: `days`, from **every** mechanic's name to his list of `[id, beginning]` in order of time; and `left`, a list of `{"id": …, "why": …}` in the order in which you tried them. `why` is `skill` if no mechanic has the skill, otherwise `time`.
