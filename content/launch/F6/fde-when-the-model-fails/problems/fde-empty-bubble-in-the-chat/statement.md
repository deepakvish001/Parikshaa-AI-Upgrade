Decide what an app does with a model's reply: show it, ask the model again, or pass the chat to a person.

An airline's chat helps passengers whose bags are lost. Every model call "worked" last night, yet some passengers saw an empty bubble, and one read "I can't help with medicine".

**Write `sort_reply(reply, phrases)`.** `reply` is a dict:

- `"stop"`: `"end"` or `"refused"`;
- `"text"`: the text; it can be missing or `None`.

**Return** by the first rule that fits:

1. `stop` is `"refused"`: `{"do": "person"}`, even if there is some text.
2. The text is missing, is `None`, or holds no letter and no digit of any script: `{"do": "again"}`.
3. The **first sentence** holds one of the `phrases`: `{"do": "person"}`. The model said no in polite words.
4. Otherwise: `{"do": "show", "text": ...}`, the text without white space at its two ends.

**The first sentence** begins at the first character that is not white space. It ends before the first `.`, `!`, `?` or line break, or at the end of the text. A phrase in a later sentence does not matter.

A phrase may also stand inside a longer word. Capitals do not matter, and the curly `’` is the same as `'`. The text you return keeps its own capitals and marks.
