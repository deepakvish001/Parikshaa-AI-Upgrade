The chat of a health insurance company shows a reply while the model is still writing it, piece by piece. Some phrases may never reach a member, for example "will be paid", because only the claims desk decides that. The first check looked at each piece alone. The pieces came as `wi`, `ll be pa`, `id`, and the promise stood on the screen. The second check waited for the whole reply, and members looked at an empty bubble for 20 seconds.

**Write the class `Guard`.** `Guard(phrases)` gets the forbidden phrases: small letters and digits, words with one space between. Capital and small letters in the reply count as the same.

- `feed(piece)` takes the next piece and returns the text that may be shown **now** (perhaps `""`).
- `end()` is called once after the last piece and returns the rest that may be shown.
- `stopped` is `True` as soon as a phrase was found, before that `False`.

**When is a phrase found?** When its letters stand in the reply and are whole words: directly before and directly after there is no letter and no digit (`str.isalnum`), or the reply begins or ends there. `approved` is not found in `unapproved`. So a phrase at the very end of what has arrived is found only when the next character comes, or at `end()`.

**After the first phrase found**, everything before its first letter is shown, and then nothing more: `feed` and `end` return `""`. The first phrase is the one whose last letter comes first; if two end on the same letter, the longer one.

**What may be shown now?** As much as possible. Hold back only from the earliest place where a forbidden phrase can still be growing: a place at the beginning of a word from which **all** the text so far is the beginning of some phrase, or a whole phrase that waits for its next character. Everything before that place must be returned at once.

What your functions return, put together, is the same however the reply is cut into pieces.
