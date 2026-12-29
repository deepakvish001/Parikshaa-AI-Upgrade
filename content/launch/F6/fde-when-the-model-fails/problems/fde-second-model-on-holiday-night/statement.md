On the night before a long weekend the airline's model provider broke down at 9 in the evening, and 600 bag chats got no reply. The airline now pays a second provider as well. In the first trial the second one refused half of the chats: it wants another form, and it takes shorter texts.

**Write `ask_with_backup(main, second, system, turns, room)`.** Return `{"text": ..., "by": ..., "why": ..., "alert": ...}`.

`system` is the airline's instruction. `turns` is the chat, oldest first: dicts with `"who"` (`"passenger"` or `"helper"`) and `"text"`. The last turn is always the passenger's.

**First** call `main.ask(system, turns)`. A provider answers `{"text": ...}` or `{"error": kind}`.

- A text: return it with `"by": "main"`.
- `"bad_request"` (our own mistake) or `"refused"` (the model will not answer this): **do not** call the second one. We do not shop around for a model that says yes.
- `"busy"`, `"down"`, `"timeout"`, `"key"` or `"quota"`: call the second one.

**Then** `second.ask(messages)`. `messages` is a list of `{"role": ..., "content": ...}`, made like this:

1. The role is `"user"` for the passenger and `"model"` for the helper. Two or more turns in a row of the same side become one message, their texts joined by one line break.
2. All contents and `system` together may have at most `room` words (`len(text.split())`). While they have more, drop the oldest message. The list must also begin with a `"user"` message, so drop a `"model"` message that has come to the front.
3. There is no place for a system text. Put `system` and one empty line (`"\n\n"`) in front of the content of the first message that is left.

If even `system` and the last message alone have more than `room` words, do not call the second one: the reason is `"too_long"`.

A text from the second: return it with `"by": "second"`. When nobody gave a text, `"text"` and `"by"` are `None`, and `"why"` is the **last** reason: the second one's error, `"too_long"`, or the main one's error if the second was not to be asked. With a text, `"why"` is `None`.

`"alert"` is `True` when either provider said `"key"` or `"quota"`, even if there is a text. These two do not pass by themselves: somebody must act.
