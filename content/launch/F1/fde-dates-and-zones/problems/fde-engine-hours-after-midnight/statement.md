Add up the engine minutes of each site for each day **on the site's own clock**, from runs written in UTC.

A company rents out cranes in several countries, and customers pay by the site's day. Your report puts Pune's night shift on the wrong day: its clock is 5 hours and 30 minutes ahead of UTC, so its new day begins at 18:30 UTC.

**Write `engine_minutes(offsets, runs, now)`.**

- `offsets`: how many minutes each site's clock is ahead of UTC, for example `{"Pune": 330, "Dubai": 240}`.
- `runs`: dicts `site`, `start` and `end`, with times like `2026-03-01T18:00Z`, in UTC. `end` is `None` while the engine is still running: count until `now`.

A run that goes past the site's midnight is shared out between its days. Two cranes that run at the same time both count.

**Return a list of dicts `site`, `day` (as `YYYY-MM-DD`) and `minutes`,** the total of all runs of that site on that day. Give only days with at least one minute, sorted by `site` and then by `day`.
