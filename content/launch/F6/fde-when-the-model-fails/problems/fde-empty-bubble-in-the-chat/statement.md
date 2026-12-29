An airline's chat helps passengers whose bags are lost. The model call "worked" every time last night, yet passengers sent screenshots: one saw an empty bubble, one saw only `...`, and a man whose insulin was in his bag read "I can't help with medicine". A reply that arrived is not yet an answer.

**Write `sort_reply(reply, phrases)`.** `reply` is a dict. `"stop"` is `"end"` or `"refused"`. `"text"` is the text, but it can be missing or `None`. Go through these rules in order; the first that fits decides:

1. `stop` is `"refused"`: return `{"do": "person"}`, even if there is some text. A person at the bag desk takes over.
2. The text is missing, is `None`, or holds no letter and no digit of any script: return `{"do": "again"}`. The app will ask the model once more.
3. The **first sentence** holds one of the `phrases`: return `{"do": "person"}`. The model said no in polite words.
4. Otherwise return `{"do": "show", "text": ...}` with the text, without white space at its two ends.

The first sentence begins at the first character that is not white space and ends before the first `.`, `!`, `?` or line break, or at the end of the text. When you look for a phrase, capitals do not matter, and the curly `’` that models like to write is the same as `'`. The text you return keeps its own capitals and marks.

A later sentence with such a phrase is fine: "Your bag is in Pune. I can't say when it will fly." is a good, honest answer.
