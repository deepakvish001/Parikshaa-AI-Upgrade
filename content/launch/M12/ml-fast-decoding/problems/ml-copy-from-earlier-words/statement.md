A big language model writes one token for every call. Text often repeats itself, so we can **guess** several tokens by copying from the text and let one call check them all. Here the model is simulated: `answer` holds the tokens it would write after `prompt`.

The text starts as `prompt`. While some of `answer` is still missing, one **call** does this:

1. **Look back.** Try `n = most`, then `most - 1`, down to `1`. Take the last `n` tokens of the text and find the **latest** earlier place where the same `n` tokens stand. An earlier place starts before the last `n` tokens do; the two may overlap. Stop at the first `n` that has such a place.
2. **Draft.** Copy the tokens that follow that place, up to `k` of them, fewer if the text ends first. With no place for any `n`, the draft is empty.
3. **Check.** Compare the draft with the missing part of `answer` from its start. Tokens are accepted until the first one that differs, or until `answer` is complete.
4. **One more.** If something is still missing, the same call also writes the next token of `answer`.

Accepted tokens and the extra token join the text.

**Write `run_with_copies(prompt, answer, most, k)`.** Both token lists are 1-D integer arrays. Return three whole numbers: the calls, the accepted tokens, and the drafted tokens (every token of every draft, also those past the end of `answer`).
