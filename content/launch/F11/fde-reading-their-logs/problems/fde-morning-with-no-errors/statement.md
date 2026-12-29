Find every stretch of time in which a log was silent for too long.

A stock broker's clients say their orders "hung" this morning, but the gateway's log has no ERROR. A stuck program writes **nothing**. A healthy gateway writes a line at least every `quiet` seconds, even if only `alive`.

**Write `quiet_times(stamps, opens, closes, quiet)`.**

- `stamps`: the time of every log line, `"HH:MM:SS"`, in time order. Times can repeat.
- `opens`, `closes`: only lines between them count, both included.

A quiet time is a stretch from one line to the next in which **more than** `quiet` seconds passed. Check the stretch from `opens` to the first line that counts, and from the last one to `closes`, too. If no line counts, `opens` to `closes` is one stretch.

**Return a list** of quiet times in time order, each `{"from": "HH:MM:SS", "to": "HH:MM:SS", "seconds": n}`.

The starter gives `seconds_of("09:15:00")`: the seconds since midnight, here `33300`.
