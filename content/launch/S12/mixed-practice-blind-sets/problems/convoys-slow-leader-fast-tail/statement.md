**Count the ways to cut a line of `n` boats into convoys so that every convoy obeys the rule**, modulo `1000000007`.

- Boat `i` has top speed `s_i`.
- Each convoy is a group of neighbouring boats, and every boat is in exactly one convoy.
- The **first** boat of a convoy must be a slowest boat of the convoy.
- The **last** boat of a convoy must be a fastest boat of the convoy.
- Equal speeds are fine. A convoy of one boat always obeys the rule.

Write the function `countCuts(s)` (in Python and C: `count_cuts`) that returns this count.
