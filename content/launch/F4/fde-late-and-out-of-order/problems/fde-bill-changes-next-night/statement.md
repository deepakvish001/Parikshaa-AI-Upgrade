Each night, send the open minutes per truck and day that are new or must be corrected.

A fish exporter pays less when a refrigerated truck's door stands open for long. Some door events come a night or a week late, so the bill said 40 minutes where the driver's book says 10.

**Write the class `Bills`.** It starts empty. `night(locked, events)` is called once a night and returns the lines to send. An event is a dict: `truck`, `day` (a whole number), `minute` of that day (0 to 1439) and `door`, `"open"` or `"shut"`. Events are in no special order, and the same one may come again.

**Open minutes of a truck on a day**, from all its events so far, in the order of `minute`: the day begins with the door shut. It is open from an `"open"` until the next `"shut"`, or until minute `1440` if none comes. An `"open"` while open and a `"shut"` while shut change nothing.

**The lines.** Bills up to and including day `locked` are paid. For every truck and day with an event tonight, compare its open minutes with what was billed so far:

- Day **after** `locked`: if nothing was billed yet, or the minutes differ, send `{"day", "truck", "kind": "total", "version", "minutes"}`. `minutes` is the whole new total, which replaces the old one. `version` is 1 for the first line of this truck and day, then 2, 3, … Send a first total even if it is 0.
- Day **up to** `locked`: if the minutes differ, send `{"day", "truck", "kind": "extra", "minutes"}` with only the **difference**, which can be below zero. Billed so far is the last total plus all extras after it, or 0 if there was nothing.
- Nothing changed: no line.

**Return the lines sorted by `day`, then by `truck`.** `locked` never goes down.
