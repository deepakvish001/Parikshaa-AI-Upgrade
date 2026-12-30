**Write a class `Desk` that sends a bank's messages: OTPs and marketing offers.**

The program makes one `Desk(cap, life, send)`. Times are whole minutes from the midnight that starts day 0; a day has 1440 minutes, and `now` never goes back.

- `choose(user, on, start, end)` sets a user's choices: `on` is `True` or `False` (offers wanted or not); `start` and `end` are minutes of the day, 0 to 1439. It replaces the user's earlier choices. A user who has never chosen wants offers and has no quiet hours.
- `take(now, id, user, kind)` hands over a message; `kind` is `"otp"` or `"offer"`. If this `id` was ever taken before, even if it was dropped, change nothing and return `False`. Otherwise the message waits, and you return `True`.
- `run(now, room)` goes once over the waiting messages: first all OTPs, then all offers, each kind in the order `take` got them. It stops as soon as `room` messages have been delivered in this run; the rest wait untouched. Return the messages dropped in this run, in the order they were dropped, as a list of pairs `(id, reason)`.

**An OTP** is dropped with `"late"` if more than `life` minutes have passed since its `take`. Otherwise deliver it. Choices, quiet hours and the cap are not for OTPs.

**An offer** is checked in this order, with the choices as they are now:

1. The user does not want offers: drop it with `"off"`.
2. The minute of the day, `now % 1440`, is in the user's quiet time: it waits. Quiet time begins at `start` and is over at `end`. If `start` is larger than `end`, it runs past midnight. If they are equal, there is none.
3. The user has already had `cap` offers delivered on the day of this run, `now // 1440`: it waits.
4. Otherwise deliver it.

**To deliver**, call `send("A", id)`. It returns `True` if provider A took the message. If it returns `False`, call `send("B", id)`. If B fails too, the message was not delivered: it waits, and the run goes on.

A waiting message keeps its place for the next run.

**In Java, C++ and JavaScript.**

- In Java `send` is a method of the third argument, `providers`: call `providers.send("A", id)`. In C++ and JavaScript `send` is a function, as in Python.
- Java and C++: `run` returns a list of `Drop`, each with `id` and `reason`.
- JavaScript: `run` returns an array of objects `{ id, reason }`.
- `a // b` is division rounded down: `a / b` for whole numbers from 0 up in Java and C++, `Math.floor(a / b)` in JavaScript.
