Find when an alarm goes on and off, by comparing the mistakes of two complaint sorters over the same last minutes.

At a food delivery the new and the old version each answer half of the complaints. When one chooses a wrong queue, the desk moves the complaint by hand. Farhan's first alarm watched only the share moved. It rang through a rainy Friday, when both versions did badly. The new alarm must look at **both**.

**Write `alarms(events, minutes, need, gap)`.** `events` is sorted by time; several can have the same minute:

`{"at": 754, "by": "new", "moved": true}`

- `at`: the minute of the day.
- `by`: `"new"` or `"old"`.
- `moved`: whether the desk moved it.

The alarm is off at the start. At every minute `m` that has events:

1. First take in **all** events of that minute.
2. Look at the last `minutes` minutes: the events with `m - minutes < at <= m`.
3. If either version has fewer than `need` events there, **leave the alarm as it is**.
4. Otherwise take for each version the share of its events there that were moved. The alarm is on when the new version's share is **more than** `gap` percentage points above the old one's, and off when it is not.

**Return a list of every change**, as `[at, "on"]` or `[at, "off"]`, in order of time.
