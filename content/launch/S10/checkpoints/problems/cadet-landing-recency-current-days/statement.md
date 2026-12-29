Count the days on which a cadet has made at least `k` landings in the last `w` days.

- You get the day of each of the `n` landings, in **any order**. Several may be on one day. There are no other landings.
- On day `d` the cadet is **current** if at least `k` landings are on days `d - w + 1` to `d`, both ends counted.

**Count all current days**, including days after the last landing.

Write the function `currentDays(k, w, days)` (in Python and C: `current_days`) that returns this count.
