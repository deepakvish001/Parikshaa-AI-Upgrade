Get a whole letter from a model that stops at a token limit: ask it to go on, join the pieces, and stay inside a token budget.

An airline's assistant writes claim letters for lost bags, and one broke off inside a word. Asked to go on, a model often repeats its last words, and tokens cost money.

**Write `write_letter(model, per_call, room)`.** `model.go_on(so_far, limit)` returns the next piece as `{"text": ..., "stop": ..., "used": ...}`.

- `so_far`: the letter so far, at first empty.
- `limit`: the most tokens this call may use, at least 1.
- `stop`: `"end"` when the letter is finished, `"length"` when it was cut.
- `used`: the tokens this call cost.

Rules:

1. Give each call the limit `per_call`, but never more than what is left of `room`, the tokens for the whole letter.
2. **Join:** find the longest text of **8 or more characters** that is both the end of the letter so far and the beginning of the new piece, and leave it out of the piece. Change nothing else: a shorter match is chance, and a piece may begin inside a word or with a space.
3. After the stop `"end"`, return the letter with `"whole": True`.
4. After the stop `"length"`, go on. But stop with `"whole": False` if the piece added **nothing** to the letter or no tokens are left.
5. Cut a letter that is not whole after its last `.`, `!` or `?`. If it has none, the text is empty.

**Return** `{"text": ..., "whole": ...}`.
