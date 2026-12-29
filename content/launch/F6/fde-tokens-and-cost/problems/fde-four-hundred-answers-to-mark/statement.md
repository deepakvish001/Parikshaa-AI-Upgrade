Every night the tuition company marks a few hundred short written answers with a model. Today each answer goes in its own call, and each call carries the same long marking instructions. "We pay for the instructions four hundred times," says the academic head. You will send several answers in one call: a bundle.

**Write `pack(answers, head, max_input, each_out, max_output)`.** `answers` is a list of `[id, tokens]` in the order in which they were handed in. A bundle must keep two limits:

- **input**: `head` tokens of instructions, once, plus the tokens of its answers, at most `max_input`;
- **output**: the model writes up to `each_out` tokens of marks for every answer, together at most `max_output`. Past that limit the reply is cut off and the last pupils get no marks.

Go through the answers in order and put each into the open bundle. If it does not fit, close that bundle and open a new one with this answer. Two kinds of answers are never sent and **do not close** the open bundle:

- `tokens` is 0: a blank sheet;
- the answer is too long even for a bundle of its own: a teacher marks it.

Return a dict: `bundles`, a list of lists of IDs; `blank` and `teacher`, lists of IDs; and `saved`, the input tokens saved against one call for each answer that is sent. Everything keeps the order of `answers`.
