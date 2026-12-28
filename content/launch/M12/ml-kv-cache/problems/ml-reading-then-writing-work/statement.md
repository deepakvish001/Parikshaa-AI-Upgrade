A language model gets a prompt of `P` tokens and must write `G` new tokens. When `n` tokens pass through the model together, token `i` looks at itself and at every token before it, so one **attention score** is made for each pair $j \le i$.

**With notes (a KV cache).** First the whole prompt passes through once. This is the **prefill**, and it already gives the first new token. After that each **decode** step passes only the newest token, which looks at all tokens before it (their notes are kept) and at itself, and gives one more new token. The last new token is never passed through.

**Without notes.** For every new token, everything there is so far (the prompt and all new tokens already written) passes through again from the start, and all its scores are made again.

A tiny example: `P = 2`, `G = 2`. With notes, 2 tokens pass and make 1 + 2 = 3 scores, then 1 token makes 3 scores: 3 tokens, 6 scores. Without notes, 2 tokens and then 3 tokens pass: 5 tokens, 3 + 6 = 9 scores.

**Write `count_work(P, G)`.** `P` and `G` are 1-D `int64` arrays of the same length `q`, one place for each request. Return an integer array of shape `(q, 4)` with the columns

1. tokens passed with notes, 2. tokens passed without notes,
3. scores made with notes, 4. scores made without notes.

Count one layer with one head. The numbers must be **exact**; every answer, and six times every answer, fits in `int64`. The program around your function reads the requests and prints the table.
