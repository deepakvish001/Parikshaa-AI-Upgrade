A forest has `n` camps joined by `n - 1` trails, so there is exactly one route between any two camps. Camp `1` is the main camp. Every other camp `i` has a trail to camp `p_i`, which has a smaller number.

A herd of elephants starts at camp `a` at minute `0` and walks the route to camp `b`, one trail every minute. When it reaches `b` it goes into the deep forest and is **gone**. At minute `0` a ranger stands at camp `c`. In one minute he may walk one trail, or wait where he is.

**Find the earliest minute at which the ranger and the herd are at the same camp.** Print `-1` if this can never happen. Meeting inside a trail does not count.

You get `q` questions `(a, b, c)`, each on its own. Write the function `firstMeeting(n, parent, queries)` (in Python and C: `first_meeting`) that returns one answer for each question.
