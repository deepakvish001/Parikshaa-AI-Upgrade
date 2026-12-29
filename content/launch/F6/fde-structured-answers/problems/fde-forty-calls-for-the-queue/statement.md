Clear a queue of chats with a limited number of model calls, and keep the best request of each chat.

A travel desk has only a few model calls left tonight. Yesterday one hopeless chat used up all of them, and the agent who took it over could not see what the model had understood.

**Write `clear_queue(model, chats, max_tries, calls)`.** `chats` holds the chat IDs in the order in which they came. `max_tries` is the most calls for one chat, `calls` the most for all together.

`model.ask(chat, errors)` is one call for one chat. It returns `{"request": ..., "errors": [...]}`, or `None` when the call timed out. Pass as `errors` the errors of this chat's **last answer**, `[]` if it has had none yet.

**The order.** Work in rounds: in each round every open chat gets one call, in the order of `chats`. Stop when no chat is open or no call is left.

**After each call**, take the first that fits:

1. The answer has no errors: the chat is closed as `done`.
2. It has the same errors as this chat's last answer before it, in whatever order: closed as `stuck`.
3. The chat has had `max_tries` calls: closed as `tries`.

Otherwise it stays open. A call that timed out **counts** for both limits, but it is not an answer: it changes neither the last errors nor the best request.

**Return a dict** with `{"status": ..., "request": ...}` for each chat ID:

- The status is `done`, `stuck`, `tries`, or `calls` for a chat still open when the calls ran out, also if its turn never came.
- The `request` is the one from the chat's answer with the **fewest errors**, the earliest if there are several, or `None` without any answer.
