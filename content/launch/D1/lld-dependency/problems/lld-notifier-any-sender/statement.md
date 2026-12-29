**Write the class `OrderNotifier`**, which tells people about their orders through whatever sender it is given.

The interface `Sender` is given. Its method `send(to, text)` tries to deliver one message and returns `true` when it was delivered, `false` when it was not.

`OrderNotifier(sender)` has these methods:

- `follow(order, person)`: from now on this person hears about this order. Returns `true`, or `false` when the person follows this order already.
- `change(order, status)`: the order has a new status. Each follower of this order gets one message, in the order in which they began to follow. The text is the order, the word `is` and the status, with single spaces: `o7 is packed`. Returns how many messages were delivered. If the order has this status already, nothing is sent and the answer is `0`. A status is kept also when nobody follows the order.
- `retry()`: sends every waiting message again, in the order in which they first failed, once each. Returns how many were delivered.
- `waiting()`: how many messages are waiting.

**A message that was not delivered waits**, and the messages after it are still sent. It waits with its own text, also when the order gets a newer status later. It stops waiting when a `retry()` delivers it; if it fails again, it keeps its place.

A person who follows later is not told about older statuses.

The program hands in its own sender, a fake: it delivers nothing, writes down every call, and refuses people who are switched off.
