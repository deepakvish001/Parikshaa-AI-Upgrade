**Write the class `Inbox` and the visitors `CountVisitor`, `SearchVisitor` and `ExportVisitor`**, without touching the message classes, which are given and finished.

A message is a `TextMessage(sender, words)`, a `VoiceMessage(sender, seconds)` or a `ForwardMessage(sender, inner)`, where `inner` is any other message, also a forwarded one. `accept(visitor)` calls `visitText`, `visitVoice` or `visitForward`. **A forward does not visit `inner`**: each visitor decides whether to go in.

- `Inbox()`: `add(message)`, and `visit(visitor)`, which hands the visitor to every message in the order of adding.
- `CountVisitor()`: `texts()`, `voices()`, `forwards()`. A forward counts as one forward; what is inside is not counted.
- `SearchVisitor(word)`: `found()` returns the places of the messages that hold `word`, in rising order. The first message visited has place `1`, and every message handed over takes one place. A text holds its own words, whole words only. A voice holds none. A forward holds what its `inner` holds, however deep. Senders are not searched.
- `ExportVisitor()`: `lines()` returns one line for each message handed over: `asha:hi+ravi` for a text, `ravi:[12s]` for a voice, and for a forward `meena>` and then the line of `inner`.

`found()` and `lines()` return a new list each time, which the caller may change. A visitor may visit several inboxes; places and lines go on. A visitor must not change a message.

The program has a visitor of its own, `PeopleVisitor`, for all the senders.

`sender`, `words`, `seconds` and `inner` are methods in Java and C++, fields in Python and JavaScript. In Python the methods are `visit_text`, `visit_voice` and `visit_forward`.
