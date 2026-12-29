Find the first minute a ranger can be at the same camp as a moving herd.

- `n` camps are joined by `n - 1` trails, so there is one route between any two camps. Camp `1` is the main camp. Every other camp `i` has a trail to camp `p_i`, which has a smaller number.
- The herd starts at camp `a` at minute `0` and walks the route to camp `b`, one trail per minute. After reaching `b` it is **gone**.
- At minute `0` the ranger is at camp `c`. In one minute he walks one trail or waits.
- Meeting inside a trail does not count.

**Find the earliest minute at which both are at the same camp, or `-1` if this can never happen.**

You get `q` questions `(a, b, c)`, each on its own. Write the function `firstMeeting(n, parent, queries)` (in Python and C: `first_meeting`) that returns one answer for each question.
