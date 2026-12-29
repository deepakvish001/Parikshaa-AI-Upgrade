The crop advice line's AI helper gets 96 percent on the test set. Farmers on the phone tell another story. The prompt of the helper carries worked examples, a question with its perfect answer, and somebody took them from the same pile of calls as the test set. Such a question measures memory only.

**Write `find_leaks(examples, golden, callbacks, limit)`.** `examples` are the questions in the prompt, `golden` the test questions. Both are lists of dicts with `id`, `text` and `call`, the id of the call the question came from, or `null` when somebody made it up. A golden question also has `passed`.

A golden question is **leaked** by an example when at least one of these holds:

- **Same talk.** Both have a call, and the two calls belong to one talk. `callbacks` is a dict from a call to the earlier call that it continues. Follow it back until a call is not in the dict: that is the first call of the talk. Two calls are of one talk when their first calls are equal. The text may be quite different then, even in another language.
- **Nearly the same words.** Take the set of words of each text: small letters, each of `. , ? ! - /` turned into a space, split at spaces. Let `common` be the number of words in both sets, and `all` the number of words in at least one. The example leaks when `common` is `limit` percent of `all` or more.

Return a dict with:

- `leaks`: for each leaked question, in the order of `golden`, a list of its id and the id of the **first** example that leaks it;
- `shown`: `[passed, questions]` over the whole set;
- `clean`: the same over the questions that are not leaked.
