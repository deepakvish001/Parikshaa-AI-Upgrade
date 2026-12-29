Ask the main model provider, and when it is out of order, ask a second one that wants another message format and shorter texts.

An airline's main provider broke down the night before a long weekend, and its bag chats got no reply. In a first trial the second provider refused half of the chats.

**Write `ask_with_backup(main, second, system, turns, room)`.** `system` is the airline's instruction. `turns` is the chat, oldest first: dicts with `"who"` (`"passenger"` or `"helper"`) and `"text"`. The last turn is always the passenger's.

**First** call `main.ask(system, turns)`. A provider answers `{"text": ...}` or `{"error": kind}`.

- A text: return it with `"by": "main"`.
- `"bad_request"` or `"refused"`: **do not** call the second one.
- `"busy"`, `"down"`, `"timeout"`, `"key"` or `"quota"`: call the second one.

**Then** call `second.ask(messages)`, a list of `{"role": ..., "content": ...}`:

1. The passenger's role is `"user"`, the helper's is `"model"`. Turns in a row of the same side become one message, their texts joined by one line break.
2. All contents and `system` together may have at most `room` words (`len(text.split())`). While they have more, drop the oldest message. Also drop a `"model"` message that stands first.
3. Put `system` and one empty line (`"\n\n"`) in front of the first message that is left, also when `system` is empty.

If `system` and the last message alone have more than `room` words, do not call the second one: the reason is `"too_long"`.

**Return `{"text": ..., "by": ..., "why": ..., "alert": ...}`.**

- A text from the second has `"by": "second"`. Without any text, `"text"` and `"by"` are `None`.
- `"why"` is `None` with a text. Otherwise it is the **last** reason: the second one's error, `"too_long"`, or the main one's error if the second was not to be asked.
- `"alert"` is `True` when either provider said `"key"` or `"quota"`, even if there is a text.
