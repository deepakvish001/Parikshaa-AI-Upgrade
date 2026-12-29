**Find the fewest protests after which your place is `place` or better.** Print `-1` if even all `n` protests are not enough.

- You have `score` points. There are `n` other boats.
- Boat `i` has `marks[i]` points and a weak spot worth `drops[i]` points.
- You may file a successful protest against a boat at most once. It takes `drops[i]` points away from that boat and adds `gain` points to **your** score.
- Your place is `1` plus the number of boats with **strictly more** points than you.

Write the function `fewestProtests(score, gain, place, marks, drops)` (in Python and C: `fewest_protests`).
