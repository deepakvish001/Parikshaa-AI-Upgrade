To save money the firm's helper keeps its answers. This week two people called.

- Nikhil, a junior, asked "what is the latest on the port case" and read about a secret offer. The file with the offer is open to partners only.
- An hour later Leela, a partner, asked something that a junior had asked before her. She got `No file found`, although three files on it are open to her.

The first version of `answer` is in the starter. **Find what is wrong and mend it.**

**`answer(person, question, find, model, saved, k)`** returns the text for this person.

- `find(question)` returns the parts of files that fit the question, best first, **from the whole firm**, as they are at this moment. It costs nothing. A part is a dict: `id`, `rev` (it goes up with each change of the text), `text` and `readers`, names of people and groups. The person may read a part when `readers` holds their `name` or one of their `groups`.
- The answer is written from the first `k` parts **that this person may read now**. If there are none, return `"No file found"` and do not call the model.
- `model(question, parts)` writes the text. It costs money. `parts` must be the list of those parts, best first.
- `saved` is a dict that lives on between the calls. You may use any keys and values.

**When the model must not be called:** when it has already answered the same question (the same text) from the same parts, with the same `id` and `rev` in the same order. Then return that text again, **whoever asks**. In every other case call it once.
