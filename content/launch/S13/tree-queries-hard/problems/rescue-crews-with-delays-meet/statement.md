For every alarm, find the smallest minute at which all called crews can be together in one cave.

- There are `n` caves. Cave `1` is at the mouth, and every other cave has a tunnel to the older cave it was dug from. Walking one tunnel takes exactly 1 minute.
- Crew `i` waits in cave `i`. It needs `a_i` minutes to get ready, and only then can start walking. A crew that need not walk is at its place after `a_i` minutes.

Then `q` things happen:

- `1 i y`: from now on crew `i` needs `y` minutes to get ready.
- `2 l r`: an alarm calls crews `l, l + 1, ..., r`. At minute 0 all of them begin to get ready. They meet in one cave. The chief may choose **any** cave, also that of a crew that is not called.

**Return that smallest minute for every alarm.** Alarms change nothing: afterwards every crew is back in its own cave.

Write `earliestMeeting(n, p, a, ops)` (in Python and C: `earliest_meeting`) that returns the answers in order.
