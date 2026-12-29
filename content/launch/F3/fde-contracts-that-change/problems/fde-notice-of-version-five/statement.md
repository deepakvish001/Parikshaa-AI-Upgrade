Compare two versions of an API call, list every difference, and say which ones can break our program.

The railway announces a new version with "some small improvements". A power house books its coal wagons with a program written for the old one.

**Write `compare(old, new, uses)`.** `old` and `new` each have two sides, `request` (what we send) and `answer` (what we get). A side is a dict from a field's name to

- `type`: `word`, `text`, `whole` or `yesno`;
- `must`: `true` if the field has to be sent (request) or is always there (answer), `false` if it may be left out;
- `words`: only for the type `word`, the list of words that may stand there.

`uses` holds two lists: the old request fields **our** program sends in every call (all `must` fields are among them), and the old answer fields it reads.

**Return a list with one dict for each difference**: `side`, `field`, `change` and `breaks`. One field can have several. `change` is

- `added` or `removed`: the field is only in the new or only in the old version. Say nothing else about it;
- `type`: the type is another one;
- `must`: `must` went from `false` to `true`; `may`: from `true` to `false`;
- `words added`, `words removed`: both types are `word`, and at least one word is new, or gone. Their order means nothing.

**`breaks` is `true` if our unchanged program can fail because of this one change:**

- The new version refuses a call when a `must` field is not sent, or when it gets a field, type or word that it does not know. In a `word` field our program may send **any** of the old words.
- Our program fails when an answer field that it reads is gone, may now be left out, has another type, or can hold a word that is not in the old list.
