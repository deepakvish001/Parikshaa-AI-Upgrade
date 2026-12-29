A small branch office of Lakshmi's accounting firm signs its requests to a ledger service. The service refuses a request whose time is more than five minutes wrong. The office PC's clock is seven minutes slow, and only the head office may set it. But every answer of the service carries its own time, in the header `Date`.

**Write `signing_time(now, replies)`.** `now` is the PC's clock at this moment, in milliseconds. `replies` are the service's earlier answers, oldest first. Each is `{"sent": …, "back": …, "headers": {…}}`: the PC's clock in milliseconds when the call left and when the answer came, and the headers. Return the **service's** time at this moment, in whole seconds, rounded down.

An answer is **usable** only if all three hold:

- It has a `Date` in the form `Tue, 29 Dec 2026 03:30:05 GMT`. Some servers on the way write other things there, such as `0`; those are not usable.
- It has no header `Age`. With an `Age`, the answer came from a store on the way, and its `Date` is old.
- `back` is not smaller than `sent`. If it is, somebody set the PC's clock during the call.

Look only at the **five newest usable** answers, because the clock may have been set since the older ones. Among these five take the one with the shortest way, the smallest `back - sent`; if there are several, the newest of them. Take its `Date` as the service's time at the middle of the call, when the PC showed `(sent + back) // 2`. The difference between the two clocks at that moment is the difference now.

If no answer is usable, trust the PC's clock.
