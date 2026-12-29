Meena at Mangal Banquets has answered hundreds of guests by hand, and her answers are good. The model should learn her tone from a few of them. So far the prompt carried the same three examples for everyone, and a question about a lift got three examples about sweets. You want examples that are **like** the guest's question.

**Write `pick(question, library, k, per_kind)`.** `library` is a list of old questions, each a dict with `id`, `day` (a number, larger is newer), `kind` (such as `food`) and `text`. `words(text)` is given: it returns the **set** of the words that count, in small letters, without little words such as "the" and "is".

The **likeness** of two texts is the number of words that both have, divided by the number of different words in the two together. If they have no word in common, it is 0.

Go through the library from the greatest likeness to the least. At equal likeness the newer one comes first (larger `day`), then the smaller `id`. Take an old question unless

- its likeness is 0; or
- a question that you have **taken** has exactly the same set of words: it would teach nothing new; or
- you have already taken `per_kind` questions of its kind: with one kind only, the model answers everything in that way.

Stop when you have `k`. Return their ids **from the least like to the most like**, that is, the other way round from the order in which you took them: a model leans on what it read last, so the best example stands nearest to the guest's question.
