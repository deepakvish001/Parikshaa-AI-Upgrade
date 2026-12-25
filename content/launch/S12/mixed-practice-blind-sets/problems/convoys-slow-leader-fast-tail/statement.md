`n` fishing boats wait in one line at the harbour gate. Boat `i` has top speed `s_i`. The harbour master cuts the line into **convoys**: each convoy is a group of neighbouring boats, and every boat is in exactly one convoy.

The sea rule for a convoy is:
- its **first** boat must be a slowest boat of the convoy (it sets an easy pace), and
- its **last** boat must be a fastest boat of the convoy (it can catch up with anyone).

Equal speeds are fine. A convoy of one boat always obeys the rule.

**Count the ways to cut the line so that every convoy obeys the rule**, modulo `1000000007`.

Write the function `countCuts(s)` (in Python and C: `count_cuts`) that returns this count.
