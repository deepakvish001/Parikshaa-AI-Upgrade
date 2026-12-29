A student missed a paper because the helper of Sarvodaya University gave a wrong date in a friendly tone. The vice chancellor's rule since then: "If it cannot prove the answer, it must say: ask the exam office. But do not send everybody to the office either." Every question to the model also costs money.

**Write `reply(question, desk, floor, need, tries)`.** The program gives you `desk`:

- `desk.search(question)` returns passages, best first: dicts with `id`, `score` and `text`.
- `desk.ask(question, passages, note)` asks the model. It answers `None` when it does not know, or a dict with `answer`, `source` (the `id` of a passage) and `quote`.

and two helpers: `numbers(text)`, the set of the numbers in a text, and `stands_in(quote, text)`, which is `True` if the words of the quote stand in the text in a row. It is `False` for a quote without words.

Search once. Only passages with a score of `floor` or more are **good enough**. Without any, return `{"office": "nothing found"}`; the model is not asked. Otherwise ask, always with all the good-enough passages in their order. The first `note` is `""`. What the model answers is

- **unknown** if it is `None`: return `{"office": "not known"}` at once;
- else checked, in this order. It **fails** with `"source"` if its `source` is not the `id` of a passage you gave, with `"quote"` if the quote does not stand in that passage, and with `"number"` if the answer has a number that is not in the quote. After a failure the next `note` is this word;
- else **proved**. The next `note` is `""` again.

An ordinary question has `need` 1. For dates and fees it is 2 or more: so many proved answers are needed, and all must have **the same numbers**. As soon as a proved answer has other numbers than the first proved one, return `{"office": "two answers"}`. As soon as `need` answers are proved, return the `answer` and `source` of the **first** one.

You may ask at most `tries` times. As soon as the calls left cannot bring enough proved answers any more, stop without another call and return `{"office": "not proved"}`.
