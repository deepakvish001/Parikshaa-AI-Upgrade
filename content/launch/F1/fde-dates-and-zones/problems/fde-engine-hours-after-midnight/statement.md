A company rents out cranes in India, Dubai and Singapore. The trackers write down when an engine ran, always in UTC. The site manager in Pune says: "Your report shows my night shift on the wrong day." His clock is 5 hours and 30 minutes ahead of UTC, so his new day begins at 18:30 UTC.

The customer pays by the site's own day. So the minutes of a run must go to the days **on the site's clock**, and a run that goes past the site's midnight is shared out between its days.

**Write `engine_minutes(offsets, runs, now)`.**

- `offsets` maps each site to the number of minutes its clock is ahead of UTC, for example `{"Pune": 330, "Dubai": 240}`.
- Each run is a dict: `site`, `start` and `end`, as texts like `2026-03-01T18:00Z`, in UTC. `end` is `None` while the engine is still running: count it until `now`.

Return a list of dicts `site`, `day` (as `YYYY-MM-DD`) and `minutes`, the total of all runs of that site on that day. Give only days with at least one minute, sorted by `site` and then by `day`. Two cranes that run at the same time both count.
