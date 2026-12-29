**Write the classes `Store` and `Inbox`**, so that an event leaves only when its change was saved, and is handled only once even when it arrives twice.

Two interfaces are given. `Sender.send(id, text)` returns `true` when the event surely arrived; `false` means that no answer came: it may have arrived or not. `Listener.on(text)` handles an event.

`Store(sender)` keeps whole numbers by key. At most one change is open at a time.

- `begin()` opens a change; `false` if one is open already.
- `set(key, value)` and `note(text)` write a value and an event into the open change; `false` if none is open.
- `save()` closes the change: its values count from now on, and its events go to the end of the outbox in the order of `note`. Each gets the next number: `1`, `2`, `3` and so on in each store. Nothing is sent. `false` if none is open.
- `cancel()` closes the change and forgets its values and events; they use up no numbers. `false` if none is open.
- `get(key)` returns the **saved** value, `0` if there is none.
- `deliver()` sends the events of the outbox, the oldest first. After `true` the event leaves the outbox for good. At the first `false` it stops, and this event stays the first in line. It returns how many events left the outbox. It works in the same way while a change is open.
- `waiting()` returns the numbers in the outbox, in order.

`Inbox(listener)` stands on the other side. `receive(id, text)` gives the text to the listener and returns `true` when the number is new to this inbox; for a number that it has had before it does nothing and returns `false`. Numbers may arrive in any order.
