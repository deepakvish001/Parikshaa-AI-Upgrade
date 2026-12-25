The island regatta is over, but the protest hour is open. You have `score` points. There are `n` other boats; boat `i` has `marks[i]` points and a weak spot in its log worth `drops[i]` points.

You may file a successful protest against a boat at most once. Each one takes `drops[i]` points away from that boat and adds `gain` points to **your** score. Your place is `1` plus the number of boats with **strictly more** points than you.

**Find the fewest protests after which your place is `place` or better.** Print `-1` if even all `n` protests are not enough.

Write the function `fewestProtests(score, gain, place, marks, drops)` (in Python and C: `fewest_protests`).
