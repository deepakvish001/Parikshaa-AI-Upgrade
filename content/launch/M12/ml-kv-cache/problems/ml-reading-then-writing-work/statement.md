Count tokens processed and attention scores made while generating, with and without a KV cache.

A model gets a prompt of `P` tokens and writes `G` new ones. When `n` tokens pass through together, token `i` looks at itself and all before it: one **score** per pair $j \le i$.

**With notes (cache).** The whole prompt passes once (**prefill**), giving the first new token. Each **decode** step then passes only the newest token, which looks at all before it and itself, and gives one more. The last new token is never passed.

**Without notes.** For every new token, everything so far passes again from the start, with all scores.

Example: `P = 2`, `G = 2`. With notes: 3 tokens, 6 scores (1 + 2 = 3, then 3). Without: 5 tokens, 3 + 6 = 9 scores.

**Write `count_work(P, G)`.** `P` and `G` are 1-D `int64` arrays of length `q`. Return an integer array `(q, 4)`:

1. tokens passed with notes, 2. without notes,
3. scores with notes, 4. without notes.

One layer, one head. Answers must be **exact**; six times every answer fits in `int64`.
