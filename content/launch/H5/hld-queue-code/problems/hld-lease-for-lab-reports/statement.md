**Write a class `LeaseQueue` that hands blood-test reports to workers, and hands a report out again when its worker did not finish in time.**

A worker makes a PDF of the report. Workers can crash, and nobody tells the queue about it. So a report is only lent, for `lease` seconds.

The program makes one `LeaseQueue(lease)` and calls four methods. `now` is the time in seconds; it never goes back.

- `add(now, name)` puts a new report in the queue. Names are never repeated. Nothing is returned.
- `take(now)` lends a report and returns a pair `(name, receipt)`. The receipt is any value you choose; the program gives it back to you later. Return `None` when no report is free.
- `ack(now, receipt)` says that the work of this take is finished. If the receipt is still good, remove the report for ever and return `True`. If not, change nothing and return `False`.
- `extend(now, receipt)` asks for more time. If the receipt is still good, its lease now ends at `now + lease`; return `True`. If not, change nothing and return `False`.

**The lease.** A take at time `t` has a lease that ends at `t + lease`. Before that moment the receipt is good and the report is not free. Exactly at that moment the receipt is good no more, for ever, and the report is free again, even if nobody else has taken it yet. After a successful `ack` the receipt is not good either.

**The order.** `take` lends the free report that was **added** first. So a report that comes back stands in its old place, ahead of all reports added after it.

**In Java, C++ and JavaScript.**

- Java and C++: `take` returns a `Lent` with `name` and `receipt`, or `null` (Java) or `nullopt` (C++) for `None`. The receipt is a `long` (`long long`); you choose its value.
- JavaScript: `take` returns `{ name, receipt }` or `null`. The receipt can be any value.
