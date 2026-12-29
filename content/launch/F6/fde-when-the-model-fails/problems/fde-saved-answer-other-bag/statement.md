Save a model's answers and use them again, but only for messages that really are the same.

An airline's bag chat saved answers under the question alone. A passenger who asked "Where is my bag?" was told, in Hindi, about a stranger's bag.

**Write `answer(msg, store, ask_model, fresh, stale)`.** `msg` is a dict. The model sees only five parts of it:

- `question`, `lang`, `prompt` (the version of our prompt) and `model` (which model);
- `facts`: a dict of what is known about this passenger's bag, empty for general questions.

It never sees `id`, `at` (the time in seconds) and `passenger`.

**Two messages share an answer exactly when all five parts are the same.**

- In `question`, capitals do not matter, any run of white space counts as one space, and white space at the ends does not count.
- In `facts` the order of the keys does not matter. Everything else does: the number `2` is not the text `"2"`.

`store.get(key)` gives what you saved under this key, or `None`. `store.put(key, value)` saves. The key must be a text; the value can be anything. An answer's age counts from when it was written.

**Return `{"from": ..., "text": ...}`**, in this order:

1. A saved answer is at most `fresh` seconds old: return it with `"from": "saved"`. Do not call the model.
2. Otherwise call `ask_model(msg)` once. It returns a text, or `None` when the model failed. Save a text with the time `at` in place of the older one, and return it with `"from": "model"`.
3. The model failed and a saved answer is at most `stale` seconds old: return it with `"from": "old"`.
4. Otherwise: `{"from": "nobody", "text": None}`.
