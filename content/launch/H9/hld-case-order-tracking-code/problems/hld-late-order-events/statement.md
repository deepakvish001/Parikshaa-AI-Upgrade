**Write a class `Orders` that tells the true status of dinner orders, and the refund, from events that may come late, twice or out of order.**

Kitchens and riders press a button at each step. Without network the phone sends it later, maybe more than once.

The program makes one `Orders(wait, limit)`. All times are whole seconds.

`event(now, id, order, kind, at)`: an event arrives at `now`, which never goes back. `at` is the time when the button was pressed, never later than `now`. `id` is the number of this one press, unique over all orders. `kind` is one of these words:

`placed`, `accepted`, `cooked`, `picked`, `delivered`, `cancelled`

`status(order)` returns a tuple `(status, refund, refused)`.

**The story of an order.** Sort all its taken events by `at`; for the same `at`, by the place of `kind` in the list above; then by smaller `id`. Go through them once. An event **counts** if its step is possible from the present status; otherwise it is refused and changes nothing.

- `placed` is possible only at the start, when the status is `none`.
- `accepted` only from `placed`, `cooked` only from `accepted`, `picked` only from `cooked`, `delivered` only from `picked`.
- `cancelled` from `placed`, `accepted` or `cooked`.

So a late event can make a refused one count, or a counted one refused, even the one that ended the order.

**What `event` returns**, checked in this order:

1. `"repeat"` if this `id` has arrived before, whatever was returned then.
2. `"closed"` if the status of the order, before this event, is `delivered` or `cancelled`, and `wait` seconds or more have passed from the `at` of the event that now ends it to `now`. The event is not taken.
3. `"taken"` otherwise. The event joins the story, even if it is refused there.

**What `status` returns:**

- `status`: the kind of the last event that counts, or `none`.
- `refund`: `full` if the status is `cancelled`; `cold` if it is `delivered` and more than `limit` seconds lie between the `at` of the counted `cooked` and the counted `delivered`; otherwise `no`.
- `refused`: a list of the ids now refused, in story order.

**In Java, C++ and JavaScript.**

- Java and C++: the method `status` returns a `Status` with `status`, `refund` and `refused`; `refused` is a list of numbers.
- JavaScript: `status` returns `{ status, refund, refused }`.
