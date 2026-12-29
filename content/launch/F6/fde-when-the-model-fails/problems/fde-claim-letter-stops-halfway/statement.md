For lost bags the assistant writes a claim letter for the passenger to sign. Dr Iyer listed forty things in her bag, and her letter ended with "one silver tea str". The model had not failed: it had reached its limit of tokens. One can ask it to go on, but then two new things hurt. Models often say the last words again, and somebody pays for each token.

**Write `write_letter(model, per_call, room)`.** Return `{"text": ..., "whole": ...}`.

`model.go_on(so_far, limit)` returns the next piece of the letter as `{"text": ..., "stop": ..., "used": ...}`. `so_far` is the letter as you have it (first the empty text), and `limit` is the most tokens this call may use, at least 1. `stop` is `"end"` when the letter is finished, or `"length"` when it was cut. `used` is the tokens it cost.

- Give each call the limit `per_call`, but never more than what is left of `room`, the tokens for the whole letter.
- **Join a piece to the letter like this:** find the longest text of **8 or more characters** that is both the end of the letter so far and the beginning of the new piece, and leave it out of the piece. Anything shorter that matches is chance, so keep it. Change nothing else: a piece may begin in the middle of a word or with a space.
- After a piece with the stop `"end"`: return the letter with `"whole": True`.
- After a piece with the stop `"length"`: go on, unless the piece added **nothing** to the letter, or no tokens are left. Then stop with `"whole": False`.

A letter that is not whole must not end in the middle of a sentence. Cut it after its last `.`, `!` or `?`. If it has none, return the empty text.
