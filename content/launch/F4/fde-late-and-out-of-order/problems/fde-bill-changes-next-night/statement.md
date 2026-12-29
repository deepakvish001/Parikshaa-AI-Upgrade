A fish exporter pays less when the door of a refrigerated truck stands open for long. Every night a job sends the **open minutes** per truck and day to the exporter's billing system. On the ghat road there is no network, so some door events come a night or a week later. The job sent every day once and never again, and the exporter found 40 minutes on the bill where the driver's book says 10.

**Write the class `Bills`.** It starts empty. `night(locked, events)` is called once a night and returns the lines to send. Each event is a dict: `truck`, `day` (a whole number), `minute` of that day (0 to 1439) and `door`, `"open"` or `"shut"`. The events are in no special order, and the same event may come again.

**The open minutes of a truck on a day**, from all its events so far, in the order of `minute`: the door is shut when the day begins. It is open from an `"open"` until the next `"shut"`. An `"open"` while it is open and a `"shut"` while it is shut change nothing. If it is still open at the end, it counts until minute `1440`.

**The lines.** The bills of all days up to and including `locked` are paid already. For every truck and day that had an event tonight, compare its open minutes with what has been billed for it so far:

- A day **after** `locked`: if nothing was billed yet, or the minutes are different, send `{"day", "truck", "kind": "total", "version", "minutes"}`. `minutes` is the whole new total, and it takes the place of the old one. `version` is 1 for the first line of this truck and day, then 2, 3, … A first total is sent even if it is 0.
- A day **up to** `locked`: that total may not change any more. If the minutes are different from what was billed, send `{"day", "truck", "kind": "extra", "minutes"}` with the **difference** only; it can be below zero. Billed so far is the last total and all extras after it, or 0 if there was nothing.
- If nothing changed, send no line.

Return the lines sorted by `day`, then by `truck`. `locked` never goes down.
