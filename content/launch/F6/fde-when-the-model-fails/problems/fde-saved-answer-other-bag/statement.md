The bag chat saves answers, so that a slow or broken model does not stop it. Last week Joseph in Kochi asked "Where is my bag?" and was told, in Hindi, about a stranger's bag in Leh. The answers had been saved under the question alone.

**Write `answer(msg, store, ask_model, fresh, stale)`.** Return `{"from": ..., "text": ...}` for one message.

`msg` is a dict. The model sees only these five parts of it: `question`, `lang`, `prompt` (the version of our prompt), `model` (which model) and `facts` (a dict: what the tracing system knows about this passenger's bag; it is empty for general questions). The rest, `id`, `at` (the time in seconds) and `passenger`, is for our log and never reaches the model.

**When two messages may share an answer:** when all five parts are the same. For `question`, capitals do not matter, any run of white space counts as one space, and white space at the ends does not count. In `facts` the order of the keys does not matter; everything else does, and the number `2` is not the text `"2"`. If a message differs only in what the model never sees, it must share: the airline pays for each call.

**What to do, in this order:**

1. If there is a saved answer that is at most `fresh` seconds old, return it with `"from": "saved"`. Do not call the model.
2. Otherwise call `ask_model(msg)` once. It returns a text, or `None` when the model has failed. Save a text with the time `at`, in place of the older one, and return it with `"from": "model"`.
3. If the model failed and there is a saved answer at most `stale` seconds old, return it with `"from": "old"`.
4. Otherwise return `{"from": "nobody", "text": None}`.

`store.get(key)` gives what you saved under this key, or `None`. `store.put(key, value)` saves. The key must be a text; the value can be anything. The store never forgets by itself. An answer's age counts from the time when it was written, not from when it was last read.
