Clients of a stock broker say that this morning their orders "hung" for minutes. The broker's IT man has searched the gateway's log for the word ERROR. "Nothing," he says. "The gateway was fine."

But a program that is stuck does not write errors. It writes **nothing**. While the gateway is healthy it writes a line at least every `quiet` seconds, even if only `alive`.

**Write `quiet_times(stamps, opens, closes, quiet)`.**

- `stamps` holds the time of every line of the log, as `"HH:MM:SS"`, in time order. Several lines can have the same time.
- Only the time from `opens` to `closes` matters, both included. The log may also hold lines from before and after it: they do not count.

A quiet time is a stretch from one line to the next in which **more than** `quiet` seconds passed. The stretch from `opens` to the first line that counts, and the one from the last line that counts to `closes`, are checked in the same way. If no line counts, the whole time from `opens` to `closes` is one stretch.

Return a list with one dict for each quiet time, in time order: `{"from": "HH:MM:SS", "to": "HH:MM:SS", "seconds": n}`.

`seconds_of("09:15:00")` is given in the starter: it returns the seconds since midnight, here `33300`.
