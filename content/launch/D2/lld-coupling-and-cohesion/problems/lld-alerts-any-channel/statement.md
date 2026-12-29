**Rebuild the alert router**, so that it can send to any number of channels of any kind, each with its own settings.

`OldRouter` in the starter works for one phone, one mailbox and one pager. It holds the settings of all three itself, so a second phone, or a new kind of channel, has no place in it.

Two interfaces are given. `Wire` has `post(to, text)`, which really sends a text. `Channel` has `deliver(level, text)`, which returns `true` when the channel took the alert.

- `SmsChannel(wire, phone, most)`: posts the first `most` characters of `text` to `phone` (all of it when it is shorter). Returns `true`.
- `MailChannel(wire, address, tag)`: posts `[tag] text` to `address`. Returns `true`.
- `PagerChannel(wire, number, least)`: when `level` is at least `least`, posts `L<level> text`, such as `L4 pump stopped`, to `number` and returns `true`. Otherwise posts nothing and returns `false`.
- `AlertRouter()` starts without channels:
  - `attach(name, channel)` adds a channel under a name and returns `true`. If the name is in use, nothing changes and it returns `false`.
  - `detach(name)` removes the channel; `false` if there is no such name.
  - `send(level, text)` gives the alert **exactly once** to every channel, in the order of attaching, and returns the list of the names that took it, in that order.

A name attached again after `detach` goes to the end. The program also attaches a channel of its own, which the router has never seen.

In Python the methods are `set_sms`, `set_mail` and `set_pager`.
