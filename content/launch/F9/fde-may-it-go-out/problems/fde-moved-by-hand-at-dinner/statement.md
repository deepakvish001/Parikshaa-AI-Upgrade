In Lucknow the complaint sorter's version 2 answers half of the complaints of a food delivery, the old version the other half. When a sorter chooses a wrong queue, the desk moves the complaint by hand. Farhan set an alarm: "Ring when more than 15 percent are moved." On the first rainy Friday it rang all evening, and nothing was wrong with version 2: in the rain complaints are harder, and the old version did just as badly. He wants an alarm that looks at **both** versions in the same minutes.

**Write `alarms(events, minutes, need, gap)`.** `events` is sorted by time; several can have the same minute:

`{"at": 754, "by": "new", "moved": true}`

`at` is the minute of the day, `by` is `"new"` or `"old"`, and `moved` says whether the desk moved it. At every minute that has events, first take in **all** events of that minute, then look at the last `minutes` minutes: at minute `m` these are the events with `m - minutes < at <= m`. For each version take the share of its events there that were moved.

- If either version has fewer than `need` events there, you know too little: **leave the alarm as it is**.
- Otherwise the alarm is on when the share of the new version is **more than** `gap` percentage points above the share of the old one, and off when it is not.

The alarm is off at the start. Return every change as `[at, "on"]` or `[at, "off"]`, in order of time.
