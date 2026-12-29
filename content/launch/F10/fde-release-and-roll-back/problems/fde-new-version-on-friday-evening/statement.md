Decide every minute if a new version stays, goes to more stations, or goes back, by comparing it with the **old version in the same minutes**.

Twenty stations of a metro run the new ticket software. Once a slow bank made it look broken, and it was taken back for nothing. Later it really was broken, and nobody noticed.

**Write the class `Watch`.** `Watch(rules)` is made once. `minute(new, old)` is called every minute with a report for each group: `{"tries": 40, "errors": {"printer": 2, "declined": 5}}`, the tickets tried and the failed ones by kind.

**It returns `"stay"`, `"next"` (give the version to more stations) or `"go back"`.** `rules` holds:

- `window`: for each group, add up the reports of the last `window` minutes, this one included.
- `ignore`: a list of error kinds that never count.
- `enough`: if the new group has fewer tries than this in the window, return `"stay"` and leave both counts below as they are.
- `least` and `times`: the minute is **bad** if the new group has at least `least` errors in the window **and** its error rate (errors divided by tries) is **more than** `times` times the old group's. With no tries, the old group's rate is 0. Any other minute is **good**.
- `bad`: after this many bad minutes in a row, return `"go back"`.
- `good`: after this many good minutes in a row, return `"next"`.

Otherwise return `"stay"`. A good minute sets the count of bad ones to 0, and the other way round.

After `"next"` everything starts afresh: both counts are 0, and no earlier minute is in the window. After `"go back"` the answer is `"go back"` for ever.
