The chat of a health insurance company told a member to take half her tablet. The company's doctor was shocked: the chat may explain the cover, never the treatment. It also must not talk about investments or about other insurers. But a first filter for the word `dose` also stopped "Is the second vaccine dose covered?", which is a fair question.

So there are two lists. `blocked` is a dict: the name of a topic, and its phrases. `allowed` is a list of phrases that are fine.

**Write `off_topics(message, blocked, allowed)`.** Return the names of the blocked topics that the message really touches, each once.

- Split the message into **words**: a word is a run of letters and digits (as `str.isalnum` sees them); everything else only separates. Capital and small letters count as the same.
- Read the words **from left to right**. At each word look at **all** phrases, blocked and allowed, that start exactly here with whole words, and take the **longest** (the one with the most words). If it is blocked, note its topic. Then go on **after its last word**. If no phrase starts here, go on with the next word.

So "vaccine dose" on the allowed list swallows the word `dose`, and "doses" is another word than "dose".

Phrases are given in small letters, as words with single spaces between. No phrase stands in both lists or under two topics. The order of the names that you return does not matter. An empty list means that the chat may answer.
