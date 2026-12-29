Plan one day: give each lift repair call a mechanic and a time. **Write `plan_day(calls, mechanics, travel)`.**

Mr. Karim, a dispatcher in Chennai, does this by hand every morning. The program must do **the same**, so that he can check it by eye.

- Times are texts like `"09:30"`. Given are `minutes("09:30")`, which is `570`, and `clock(570)`, which is `"09:30"`.
- `travel[a][b]`: the drive in minutes between two areas, the same both ways, also inside one area.
- A mechanic has `name`, `base` (an area), `skills`, `from` and `to`. He leaves his base at `from` at the earliest and must be **back at the base** by `to`.
- A call has `id`, `area`, `skill`, `minutes` (the length of the work), `from` and `to` (the work must **begin** between them, both included; it may end later) and `stuck` (`true`: somebody is in the lift).

**Which call first?** The stuck ones, then the others. Within each group the earlier `to`, then `id` in alphabetical order. A placed call is never moved again.

**Who gets it?** Look at every mechanic with that skill and at **every gap in his day**: before his first call, between two calls, after the last one. The work begins as early as possible, but not before the drive from the last place is done, and not before the call's `from`. The gap works if this beginning is not after the call's `to`, and if he then reaches his next call, or his base, in time. Choose

1. the earliest beginning;
2. if equal, the smaller **detour**: the drive to the call plus the drive onward, minus the direct drive between those two places;
3. if equal, the name first in the alphabet.

**Return a dict**: `days`, from **every** mechanic's name to his list of `[id, beginning]` in order of time; and `left`, a list of `{"id": …, "why": …}` in the order in which you tried them. `why` is `skill` if no mechanic has the skill, otherwise `time`.
