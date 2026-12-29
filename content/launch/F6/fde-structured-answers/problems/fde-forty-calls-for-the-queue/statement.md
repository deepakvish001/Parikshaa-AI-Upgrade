At nine in the evening the travel desk still has a queue of chats, and its contract for the model allows only a few more calls today. Yesterday the first chat, a hopeless one, used up all of them. The other customers got nothing, and the agent who took over the hopeless one could not even see what the model had understood.

**Write `clear_queue(model, chats, max_tries, calls)`.** `chats` holds the chat IDs in the order in which they came. `max_tries` is the most calls for one chat, `calls` the most for all together.

`model.ask(chat, errors)` is one call for one chat. It returns `{"request": ..., "errors": [...]}`, the request and what the desk's check found wrong with it, or `None` when the call timed out. Pass as `errors` the errors of this chat's **last answer**, and `[]` if it has had no answer yet.

**The order.** Work in rounds: in each round every open chat gets one call, in the order of `chats`. Then the next round begins with the chats that are still open. Stop when no chat is open or no call is left.

**After each call**, look at the chat in this order:

1. The answer has no errors: the chat is closed as `done`.
2. The answer has the same errors as this chat's last answer before it, in whatever order: closed as `stuck`. One more call would not help.
3. The chat has had `max_tries` calls: closed as `tries`.

Otherwise it stays open. A call that timed out **counts** for both limits. It is not an answer, so it changes neither the last errors nor the best request.

Return a dict with, for each chat ID, `{"status": ..., "request": ...}`. The status is `done`, `stuck`, `tries`, or `calls` for a chat that was still open when the calls ran out, also if its turn never came. The `request` is the chat's answer with the **fewest errors**, the earliest of them if there are several, so that an agent can go on from there. Without any answer it is `None`.
