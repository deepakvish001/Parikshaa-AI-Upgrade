Find the test questions that a model has already seen in its prompt, and work out the score without them.

A crop advice line's AI helper gets 96 percent on the test set, but does worse on the phone. The worked examples in its prompt came from the same calls as the test set.

**Write `find_leaks(examples, golden, callbacks, limit)`.** `examples` are the questions in the prompt, `golden` the test questions. Both are lists of dicts with `id`, `text` and `call`: the id of the call the question came from, or `null`. A golden question also has `passed`.

A golden question is **leaked** by an example when at least one of these holds:

1. **Same talk.** Both have a call, and the two calls belong to one talk, however different the texts are. `callbacks` is a dict from a call to the earlier call that it continues. Follow it back until a call is not in the dict: that is the first call of the talk. Two calls are of one talk when their first calls are equal.
2. **Nearly the same words.** Take the set of words of each text: small letters, each of `. , ? ! - /` turned into a space, split at spaces. Let `common` be the number of words in both sets, and `all` the number in at least one. The example leaks when `common` is `limit` percent of `all` or more.

**Return** a dict with:

- `leaks`: for each leaked question, in the order of `golden`, a list of its id and the id of the **first** example that leaks it;
- `shown`: `[passed, questions]` over the whole set;
- `clean`: the same over the questions that are not leaked.
