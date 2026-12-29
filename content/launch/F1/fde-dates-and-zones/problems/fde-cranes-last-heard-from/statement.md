A crane rental company has trackers of two makers on its machines. The map shows some cranes "last seen in 1970" and others "last seen in the year 58000". The column `ts` is the time since the start of 1970 in UTC. The old trackers send it in **seconds**, the new ones in **milliseconds**, and a machine may have changed its tracker in the middle of the file.

One thing is sure: all real messages were sent in the years **2015 to 2035**. So a value `v` means

- seconds, if `v` seconds after 1970 lies in those years (`1420070400 ≤ v < 2082758400`);
- milliseconds, if `v` milliseconds after 1970 lies in those years;
- nothing, in every other case: skip that message.

`ts` may be a number, a text of digits such as `"1767225600"`, or something useless: `null`, `""`, `"n/a"`, `0`.

**Write `last_heard(messages)`.** Each message is a dict with `machine` and `ts`. Return a dict that has **every** machine of the file: its latest time as text like `2026-01-01T00:00:00Z`, in UTC, with a part of a second cut off; or `None` if none of its messages has a usable time.
