Stop forbidden phrases in a chat reply that arrives piece by piece, and show everything harmless as early as possible.

A health insurance company's chat may not say "will be paid"; only the claims desk decides that. A check of each piece alone missed `wi`, `ll be pa`, `id`. A check of the whole reply kept members waiting.

**Write the class `Guard`.** `Guard(phrases)` gets the forbidden phrases: small letters and digits, words with one space between. Capital and small letters in the reply count as the same.

- `feed(piece)` takes the next piece and returns the text that may be shown **now** (perhaps `""`).
- `end()` is called once after the last piece and returns the rest that may be shown.
- `stopped` is `True` as soon as a phrase was found, before that `False`.

**When is a phrase found?** When it stands in the reply as whole words: directly before and after it there is no letter and no digit (`str.isalnum`), or the reply begins or ends there. `approved` is not found in `unapproved`. So a phrase at the end of what has arrived is found only when the next character comes, or at `end()`.

**After the first phrase found**, everything before its first letter is shown, and then nothing more: `feed` and `end` return `""`. The first phrase is the one whose last letter comes first; if two end on the same letter, the longer one.

**What may be shown now?** As much as possible. Hold back only from the earliest place where a phrase can still be growing. That is the beginning of a word from which **all** the text so far is the beginning of some phrase, or a whole phrase that waits for its next character. Return everything before that place at once.

What your functions return, put together, is the same however the reply is cut into pieces.
