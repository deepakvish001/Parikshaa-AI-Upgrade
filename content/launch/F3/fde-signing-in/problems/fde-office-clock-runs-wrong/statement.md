Work out the ledger service's time from its earlier answers, because the PC's own clock is wrong.

A branch office signs its requests, and the service refuses one whose time is more than five minutes wrong. The PC's clock is seven minutes slow, and the office may not set it. But the service's answers carry its time in the header `Date`.

**Write `signing_time(now, replies)`.**

- `now`: the PC's clock at this moment, in milliseconds.
- `replies`: the service's earlier answers, oldest first, each `{"sent": …, "back": …, "headers": {…}}`: the PC's clock in milliseconds when the call left and when the answer came, and the headers.

An answer is **usable** only if all three hold:

- It has a `Date` in the form `Tue, 29 Dec 2026 03:30:05 GMT`. Some servers on the way write other things, such as `0`.
- It has no header `Age`. With one, the answer came from a store on the way, and its `Date` is old.
- `back` is not smaller than `sent`. If it is, somebody set the PC's clock during the call.

Then:

1. Look only at the **five newest usable** answers: the clock may have been set since the older ones.
2. Among these take the one with the smallest `back - sent`; if there are several, the newest of them.
3. Its `Date` is the service's time at the middle of the call, when the PC showed `(sent + back) // 2`. The difference between the two clocks then is the difference now.
4. If no answer is usable, trust the PC's clock.

**Return the service's time at this moment, in whole seconds, rounded down.**
