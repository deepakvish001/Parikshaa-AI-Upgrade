Pack pupils' answers into bundles, one model call for each bundle, without breaking two token limits.

Every night a tuition company marks hundreds of short answers with a model. Each answer goes in its own call today, and each call carries the same long marking instructions.

**Write `pack(answers, head, max_input, each_out, max_output)`.** `answers` is a list of `[id, tokens]` in the order in which they were handed in. A bundle must keep two limits:

- **input**: `head` tokens of instructions, once, plus the tokens of its answers, at most `max_input`;
- **output**: `each_out` tokens of marks for every answer, together at most `max_output`.

Go through the answers in order and put each into the open bundle. If it does not fit, close that bundle and open a new one with this answer.

Two kinds of answers are never sent and **do not close** the open bundle:

- `tokens` is 0: a blank sheet;
- the answer is too long even for a bundle of its own: a teacher marks it.

**Return a dict**, everything in the order of `answers`:

- `bundles`: a list of lists of IDs;
- `blank` and `teacher`: lists of IDs;
- `saved`: the input tokens saved against one call for each answer that is sent.
