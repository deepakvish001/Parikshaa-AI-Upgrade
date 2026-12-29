Name the forbidden topics that a chat message touches, without stopping fair questions.

A health insurance company's chat may explain the cover, but never the treatment, investments or other insurers. A first filter for the word `dose` also stopped "Is the second vaccine dose covered?", which is a fair question.

**Write `off_topics(message, blocked, allowed)`.** `blocked` is a dict from a topic's name to its phrases. `allowed` is a list of phrases that are fine.

1. Split the message into **words**: runs of letters and digits (as `str.isalnum` sees them). Everything else only separates. Capital and small letters count as the same.
2. Read the words **from left to right**. At each word look at **all** phrases, blocked and allowed, that start exactly here with whole words, and take the **longest** (the most words).
3. If it is blocked, note its topic. Then go on **after its last word**.
4. If no phrase starts here, go on with the next word.

So "vaccine dose" on the allowed list swallows the word `dose`, and "doses" is another word than "dose".

Phrases are in small letters, with single spaces between words. No phrase stands in both lists or under two topics.

**Return the names of the topics that you noted**, each once, in any order. An empty list means that the chat may answer.
