Return the best circulars for a question, where rare words count more than common ones.

A helpline's search only counts how often the typed words occur. So the long general circular always wins: it says *scheme* forty times.

**Write `search(circulars, question, k)`.** Each circular is a dict with `id`, `subject` and `text`. Take every **different** word of the question:

- its **weight** is `n // h`: `n` is the number of circulars, `h` is how many of them hold the word, in the subject or in the text. A word that no circular holds gives nothing;
- a circular gets `weight` times this number: how often its **text** holds the word, but never more than 3, plus 2 if its **subject** holds the word.

The score of a circular is the sum over the words.

**Return the IDs of the `k` best circulars, highest score first**; with equal scores the smaller ID (as text) comes first. A circular with score 0 is never shown.

The starter's `words(text)` gives the words in small letters, without the marks around them. Only whole words count: `pension` is not in `pensioner`.
