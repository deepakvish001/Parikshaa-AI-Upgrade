Make one model call serve all equal questions that are waiting at the same time.

A flight is cancelled at 18:05, and within a minute 140 passengers ask the airline's chat about their bags. The first answer takes 20 seconds, so nothing is saved yet, and 140 equal calls overload the provider.

**Write the class `Together`.** The program makes one object, `Together(app, tries, old)`, and calls its methods in order of time. They act through `app`:

- `app.now()`: the time in seconds.
- `app.start(key)`: starts a model call and returns its number: 1, 2, 3, …
- `app.cancel(call)`: stops a running call.
- `app.send(who, text)`: sends a passenger the answer, or `None` for "sorry, no answer".

Questions with the same `key` are equal.

**`ask(who, key)`**: a passenger asks.

- If they already wait for this key, do nothing.
- Otherwise take the running call for this key that was **started last**. If it started at most `old` seconds ago, they wait for it too.
- If there is none, or it is older, start a new call. The older call goes on for those who wait for it.

**`answer(call, text)`**: send the text to all who wait for this call, in the order in which they asked. The call is over.

**`fail(call)`**: if fewer than `tries` calls were made for this group, start **one** new call with the same key. The whole group waits for it in the same order, and it counts as started now. Otherwise send `None` to each, in order.

**`leave(who)`**: the passenger no longer waits for anything. Cancel each call for which nobody waits any more, the lowest number first.

Ignore news of a call that is over or cancelled.
