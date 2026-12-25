At the flying academy a cadet may carry a passenger only when her practice is fresh. On day `d` she is **current** if she made at least `k` landings on the days `d - w + 1` to `d`, both ends counted.

You get the day of each of her `n` landings. The days come in **any order**, and she may land several times on one day. She makes no other landings, before or after.

**Count the days on which she is current.** Count every such day, also days after her last landing.

Write the function `currentDays(k, w, days)` (in Python and C: `current_days`) that returns this count.
