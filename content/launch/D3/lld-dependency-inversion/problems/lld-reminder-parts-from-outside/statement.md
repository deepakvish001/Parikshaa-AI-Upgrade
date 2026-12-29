**Change `ReminderService` so that it takes the time, the sending and the storing from outside.**

The service in the editor counts its own minutes, keeps its own list and prints by itself. So nobody can test it, and a restart loses every reminder.

Three interfaces and the class `Reminder` (`id`, `due`, `who`, `text`) are given:

- `Clock`: `now()` returns the minute it is now.
- `Sender`: `send(who, text)` tries once and returns true when the message arrived.
- `ReminderStore`:
  - `add(due, who, text)` keeps a reminder and returns its id: `1`, `2`, `3` and so on.
  - `waiting()` returns the reminders kept, in the order of their ids. The list is new at every call.
  - `remove(id)` takes one out and returns true, or returns false when that id is not kept.

Write `ReminderService(clock, sender, store)`:

- `remind(who, minutes, text)` keeps a reminder due `minutes` after now and returns its id. The time comes from the clock at this call.
- `cancel(id)` returns true when the reminder was still waiting and is now gone, otherwise false.
- `tick()` tries to send every waiting reminder with `due` at most now, the earliest `due` first, equal ones by the smaller id. Each is tried once. When it arrived, it leaves the store. When it did not, it stays and is tried again at the next `tick()`. Returns how many arrived.

Sending may take minutes, and the clock runs on meanwhile. **`tick()` reads the clock once, before it sends anything.** A new service on the same store must go on with the reminders of the old one.
