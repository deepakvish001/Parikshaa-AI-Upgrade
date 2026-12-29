Twenty stations of the metro run the new ticket software, all the others still the old one. On Friday evening the bank was slow for ten minutes, an alarm saw "too many errors", and the new version was taken back, though it was fine. A week later it really was broken at a few quiet stations, and nobody noticed until Monday.

Now somebody must decide every minute, and compare the new version with the **old one in the same minutes**.

**Write the class `Watch`.** `Watch(rules)` is made once. `minute(new, old)` is called every minute with a report for each group: `{"tries": 40, "errors": {"printer": 2, "declined": 5}}`, the tickets tried and the failed ones by kind. It returns `"stay"`, `"next"` (give the version to more stations) or `"go back"`.

`rules` holds whole numbers and one list:

- `window`: add up the reports of the last `window` minutes, this one included, for each group;
- `ignore`: kinds of errors that are nobody's fault here, such as a card without money: never count them;
- `enough`: if the new group has fewer tries than this in the window, return `"stay"` and leave both counts below as they are;
- `least` and `times`: the minute is **bad** if the new group has at least `least` errors in the window **and** its error rate (errors divided by tries) is **more than** `times` times the old group's rate. If the old group had no tries, its rate is 0. Any other minute is **good**;
- `bad`: after this many bad minutes in a row, return `"go back"`;
- `good`: after this many good minutes in a row, return `"next"`.

Otherwise return `"stay"`. A good minute sets the count of bad ones to 0, and the other way round.

After `"next"` other stations are in the group, so everything starts afresh: both counts are 0, and no earlier minute is in the window. After `"go back"` the answer is `"go back"` for ever.
