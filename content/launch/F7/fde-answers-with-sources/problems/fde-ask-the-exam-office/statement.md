**Write `reply(question, desk, floor, need, tries)`: give the model's answer only if it is proved, else send the student to the exam office.**

A wrong date from a university's helper made a student miss a paper. Every question to the model costs money.

Given are:

- `desk.search(question)`: passages, best first, as dicts with `id`, `score` and `text`.
- `desk.ask(question, passages, note)`: the model's answer. `None` if it does not know, else a dict with `answer`, `source` (the `id` of a passage) and `quote`.
- `numbers(text)`: the set of the numbers in a text.
- `stands_in(quote, text)`: `True` if the quote's words stand in the text in a row; `False` for a quote without words.

Search once. Passages with a score of `floor` or more are **good enough**. If there are none, **return `{"office": "nothing found"}`** without asking.

Ask with all good-enough passages, in their order. The first `note` is `""`. Then:

1. `None`: **return `{"office": "not known"}`** at once.
2. Otherwise check in this order. The answer **fails** with `"source"` if its `source` is not the `id` of a passage you gave, with `"quote"` if the quote does not stand in that passage, with `"number"` if the answer has a number that is not in the quote. The next `note` is this word.
3. Otherwise it is **proved**, and the next `note` is `""`. If it does not have **the same numbers** as the first proved answer, **return `{"office": "two answers"}`** at once. As soon as `need` answers are proved, **return the `answer` and `source` of the first one**. (`need` is 1; for dates and fees 2 or more.)

Ask at most `tries` times. As soon as the calls left cannot bring enough proved answers, make no further call and **return `{"office": "not proved"}`**.
