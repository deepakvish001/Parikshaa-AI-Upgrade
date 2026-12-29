A family plans its sangeet over two weeks in one long chat. The model takes only a limited number of tokens, so the program cut off the oldest messages. Yesterday the helper asked for the date of the function, for the third time: the date had stood in the first message.

**Write `fit(system, turns, limit, cost)`.** `system` is the system note. `turns` is the chat so far: dicts with `role`, `content` and `facts`. It goes turn by turn, begins and ends with a `user` turn. `facts` is a dict of what another program has read in that message, such as `{"date": "12 May"}`; mostly it is empty. `cost(messages)` tells how many tokens a list of messages needs.

Return the messages to send, each a dict with only `role` and `content`; the first one has the role `system`.

1. If the note and the whole chat cost at most `limit`, send them unchanged.
2. Otherwise leave out turns **from the oldest on**. What stays is the last part of the chat, without gaps, and it begins with a `user` turn. The guest's last message always stays.
3. When turns are left out, the content of the system message is `system`, a line break and a line about them: `Left out: 4 messages.` and, if there are facts to carry, also `Known so far: date = 12 May; guests = 300.`, with one space between the two sentences. The line costs tokens as well.
4. Its facts are those of the turns left out. If a fact was said more than once there, the newest value counts. A fact that a turn which **stays** names too is not in the line, since the guest may have changed it. The facts are sorted by name.
5. Of all the ways that cost at most `limit`, choose the one that keeps the most turns. If there is none, return `None`: then a person takes over.
