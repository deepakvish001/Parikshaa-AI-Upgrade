Find the latest message time of every machine, when some times are in seconds and others in milliseconds.

A crane rental company has trackers of two makers, so its map shows some cranes "last seen in 1970". One machine may even send both units.

**Write `last_heard(messages)`.** Each message is a dict with `machine` and `ts`, the time since the start of 1970 in UTC. `ts` may be a number, a text of digits such as `"1767225600"`, or something useless: `null`, `""`, `"n/a"`, `0`.

All real messages are from the years **2015 to 2035**. So a value `v` means

- **seconds**, if `v` seconds after 1970 lies in those years (`1420070400 ≤ v < 2082758400`);
- **milliseconds**, if `v` milliseconds after 1970 lies in those years;
- nothing otherwise: skip that message.

**Return a dict with every machine of the file:** its latest time as text like `2026-01-01T00:00:00Z`, in UTC, with a part of a second cut off; or `None` if it has no usable time.
