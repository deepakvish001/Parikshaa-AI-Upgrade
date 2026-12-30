**Write a class `WakeCalls` that keeps the wake-up calls of a night train's passengers and hands out each call when its time has come.**

The program makes one `WakeCalls()` and calls four methods. `now` is the time in seconds; it never goes back. A passenger is known by the seat, for example `b12`, and has at most one booking at a time.

- `book(now, seat, at)` books a call for time `at`. If the seat already has a booking, the new one replaces it: the old time counts no more. `at` may be `now` or earlier; such a call is due at once. Nothing is returned.
- `cancel(now, seat)` removes the seat's booking and returns `True`. If the seat has no booking now, return `False`. A call that was already handed out is not a booking any more.
- `due(now, limit)` hands out calls that are due, that is with `at` equal to `now` or earlier. Return a list of at most `limit` seats and remove their bookings. The earliest `at` comes first. On equal `at`, the booking made earlier comes first; a booking that replaced another was made at the moment it replaced it, even if `at` is the same as before. Calls beyond `limit` stay booked for the next `due`. With nothing due, return an empty list.
- `wait(now)` tells the worker how long it may sleep: the number of seconds from `now` until the earliest booked `at`. Return 0 if a call is due already, and `None` if there is no booking at all. It changes nothing.

After a seat was called or cancelled, it can book again.

**In Java, C++ and JavaScript.**

- In Java `wait` is `waitTime`, because every Java object already has a method `wait`.
- For `None` return `null` in Java and JavaScript and `nullopt` in C++.
