Cut a long chat so that it costs at most `limit` tokens, and carry the facts of the messages left out.

A family plans its sangeet in one long chat. The program cut off the oldest messages, and the helper asked for the date again.

**Write `fit(system, turns, limit, cost)`.**

- `system`: the system note.
- `turns`: the chat, dicts with `role`, `content` and `facts`. The roles alternate; the first and last turn are `user` turns. `facts` is what was read in that message, such as `{"date": "12 May"}`; mostly it is empty.
- `cost(messages)`: the tokens that a list of messages needs.

1. If the note and the whole chat cost at most `limit`, send them unchanged.
2. Otherwise leave out turns **from the oldest on**. What stays is the last part of the chat, without gaps, and begins with a `user` turn. The guest's last message always stays.
3. Then the system message is `system`, a line break and a line such as `Left out: 4 messages.` If there are facts to carry, a space and `Known so far: date = 12 May; guests = 300.` follow. This line costs tokens too.
4. It carries the facts of the turns left out, sorted by name, each with its newest value there. A fact that a turn which **stays** names too is not in it.
5. Of all the ways that cost at most `limit`, choose the one that keeps the most turns.

**Return the messages to send**, dicts with only `role` and `content`, the first with the role `system`. If no way fits, return `None`.
