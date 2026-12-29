Flight K712 is cancelled at 18:05, its bags already unloaded. Within a minute 140 passengers ask the chat where their bags are. Saved answers do not help: the first answer takes 20 seconds, and until then nothing is saved. So 140 equal calls went to the model, and the provider answered most of them with "busy". The airline wants **one call for equal questions that are waiting at the same time**.

**Write the class `Together`.** The program makes one object, `Together(app, tries, old)`, and tells it what happens, in order of time. Your methods act through `app`:

- `app.now()`: the time in seconds.
- `app.start(key)`: starts a model call and returns its number: 1, 2, 3, …
- `app.cancel(call)`: stops a running call.
- `app.send(who, text)`: sends a passenger the answer, or `None` for "sorry, no answer".

Two questions with the same `key` are equal (another part of the app makes the key).

**`ask(who, key)`**: a passenger asks.

- If this passenger already waits for this key, do nothing: people tap twice.
- Otherwise look at the running call for this key that was **started last**. If it began at most `old` seconds ago, the passenger waits for it too. If there is none, or it is older, start a new call: news may have come in since then. The older call goes on for those who wait for it.

**`answer(call, text)`**: the call has brought a text. Send it to all who wait for this call, in the order in which they asked. The call is over.

**`fail(call)`**: the call has failed. If fewer than `tries` calls have been made for this group, start **one** new call with the same key; the whole group waits for that one, in the same order, and it counts as started now. Otherwise send `None` to each of them, in order.

**`leave(who)`**: the passenger closes the chat and no longer waits for anything. A call for which nobody waits any more is cancelled; if there are several, the lowest number first. The others lose nothing, whoever has left.

News of a call that is over or cancelled can still arrive, for the network is slow. Ignore it.
