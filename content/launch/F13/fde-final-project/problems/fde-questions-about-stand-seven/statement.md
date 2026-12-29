Step 4 of 7 for the company with the bicycle stands. Clerks at the stands phone Meenal all day: till when is our permit valid, what is the fine for a missing light, how many cycles may we keep? Now a model will answer them, but a wrong number costs a fine. So an answer goes out only with its sources, and only when your code has checked them.

Steps 1 to 3 are ready in the starter; the program has already used them to fill the board from the sheet and the master list. **Write `answer(question, passages, model)`.**

`passages` is a list of `{"id", "text"}`: first the city's rules (`R1`, `R2`, ...), then one line for every card, with the stand as its `id`: `Stand S-007, Lake Gate: permit CP-114 valid till 2027-03-31, 24 cycles, 30 allowed, open.` Ready is `topics(text)`: the set of words that matter in a text, where `stand 7`, `S-7` and `S-007` all become `s007`. So `topics("Is stand 7 open?")` is `{"s007", "open"}`.

1. **Pick** the passages that the question names or shares a word with. A passage is *named* when `topics` of its `id` and `topics` of the question have a word in common. Named ones come first, then those whose text shares more words with the question, then the order in `passages`. Keep the first 3. If there is none, return the status `"no source"` and do not call the model.
2. **Ask** `model.ask(question, picked, None)`. `picked` is the list of passages from step 1. The reply is `{"text": ..., "sources": [...]}`.
3. **Check** the reply. The first problem that fits counts:
   - `"empty"`: the text is empty or there are no sources;
   - `"source"`: one of the sources is not the `id` of a picked passage;
   - `"number"`: a number in the reply's text stands in none of the texts of **its own sources**. A number is a run of digits, and `007` is the same number as `7`.
4. With a problem, ask **once** more: `model.ask(question, picked, problem)`, and check again.

Return `{"status", "text", "sources"}`:

- a good reply: `"ok"` with the reply's text and sources;
- two bad replies: `"ask a person"`, `None` and the `id`s of all picked passages, in their order;
- nothing picked: `"no source"`, `None` and `[]`.
