A power house books coal wagons with a program that was written for version 4 of the railway's API. On Friday a notice comes: "Version 5 goes live in six weeks. Some small improvements." Mr. Toppo has one question: "Will **our** program break, and where?"

**Write `compare(old, new, uses)`.** `old` and `new` describe one call. Each has two sides, `request` (what we send) and `answer` (what we get), and each side is a dict from a field's name to

- `type`: `word`, `text`, `whole` or `yesno`;
- `must`: `true` if the field has to be sent (request), or is always there (answer); `false` if it may be left out;
- `words`: only for the type `word`, the list of words that may stand there.

`uses` holds two lists: the names of the old request fields our program sends in every call, and the names of the old answer fields it reads. It sends every `must` field of the old version.

**Compare every field on both sides** and list each difference on its own as a dict with `side`, `field`, `change` and `breaks`. `change` is one of:

- `added`, `removed`: the field is only in the new or only in the old version. Nothing else is said about it.
- `type`: the type is another one.
- `must`: `must` went from `false` to `true`. `may`: it went from `true` to `false`.
- `words added`, `words removed`: both types are `word`, and at least one word is new, or gone. The order of the words means nothing.

One field can have several of these.

**`breaks` is `true` if our unchanged program can fail because of this one change.** What we know:

- The new version refuses a call when a `must` field is not sent, and when it gets a field, a type or a word that it does not know. In a `word` field our program may send **any** of the old words.
- Our program looks only at the answer fields that it reads. It fails when such a field is taken away, may now be left out, has another type, or can hold a word that is not in the old list.
