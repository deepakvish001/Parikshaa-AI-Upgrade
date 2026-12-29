**Find what is wrong in `answer` (in the starter) and mend it: a helper that saves its answers gives some people the wrong one.**

In a law firm a junior read about a secret offer from a file open to partners only. An hour later a partner asked what a junior had asked before her and got `No file found`, although three files on it are open to her.

`answer(person, question, find, model, saved, k)` must work like this:

- `find(question)` returns the parts of files that fit the question, best first, **from the whole firm**, as they are now. It costs nothing. A part is a dict: `id`, `rev` (it goes up with each change of the text), `text` and `readers`, names of people and groups.
- The person may read a part when `readers` holds their `name` or one of their `groups`.
- The answer is written from the first `k` parts **that this person may read now**. If there are none, return `"No file found"` and do not call the model.
- `model(question, parts)` writes the text and costs money. `parts` must be the list of those parts, best first.
- `saved` is a dict that lives on between the calls. You may use any keys and values.

**Do not call the model** when it has already answered the same question (the same text) from the same parts: the same `id` and `rev` in the same order. Return that text again, **whoever asks**. In every other case call it once.

**Return the text for this person.**
