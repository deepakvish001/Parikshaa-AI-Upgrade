A mine has `n` caves. Cave `1` is at the mouth, and every other cave was dug from an older cave, with a tunnel between the two. A rescue crew walks through one tunnel in exactly 1 minute.

Crew `i` waits in cave `i`. It needs `a_i` minutes to get ready, and only then can it start walking. A crew that does not need to walk is at its place after `a_i` minutes.

`q` things happen, one after another:

- `1 i y`: from now on crew `i` needs `y` minutes to get ready.
- `2 l r`: an alarm calls the crews with the numbers `l, l + 1, ..., r`. At minute 0 all of them begin to get ready. They want to meet in one cave of the mine. The chief may choose **any** cave, also one of a crew that is not called.

**For every alarm, find the smallest minute at which all called crews can be together in one cave.** Alarms do not change anything: after an alarm every crew is back in its own cave.

Write the function `earliestMeeting(n, p, a, ops)` (in Python and C: `earliest_meeting`) that returns the answers in order.
