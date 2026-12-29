A family wrote to a tour operator's agent: "My grandmother cannot climb stairs." Sixty messages later the agent took a hotel on the third floor without a lift. The old part of the chat had been replaced by a summary, and this sentence was not in it. The booking code of the first hotel was not in it either, so the agent could not even cancel.

**Write `shorten(chat, limit, keep, write_summary)`** and return the new chat, a list. Do not change `chat`. A message is `{"from": "customer", "model", "tool" or "summary", "text": ...}`. The answers of tools stand directly after the model message that called them.

1. Count the words of all texts, split at spaces. If they are at most `limit`, return the chat as it is.
2. The **recent part** is the last `keep` messages. It may not begin with a tool's answer: then it begins earlier, at the model message that called the tool.
3. In the **old part** before it, the customer's messages stay word for word. All its other messages, an older summary too, go in one list to `write_summary(messages)`, which returns a text. It is a model, so it costs money: call it once at most.
4. A **booking code** is two letters `A` to `Z`, a `-` and four digits, as in `HT-4821`, with no letter or digit directly before or after it. If codes of the summarised messages are missing in the summary's text, add a space and `Refs: HT-4821, BT-1001.` to it, with each missing code once, in the order in which they first appear.

The new chat is: the customer's old messages in order, then `{"from": "summary", "text": ...}`, then the recent part.

If there is nothing to summarise, or only one message that is itself a summary, return the chat as it is, without calling `write_summary`.
