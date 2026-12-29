Pick the old questions most like a guest's question, as examples for the model.

Meena at Mangal Banquets has answered hundreds of guests well, and the model should learn her tone. So far every prompt carried the same three examples: a question about a lift got examples about sweets.

**Write `pick(question, library, k, per_kind)`.** `library` is a list of old questions, dicts with `id`, `day` (larger is newer), `kind` (such as `food`) and `text`. `words(text)` is given: it returns the **set** of the words that count, in small letters, without little words such as "the" and "is".

The **likeness** of two texts is the number of words that both have, divided by the number of different words in the two together. With no common word it is 0.

Go through the library from the greatest likeness to the least. At equal likeness the larger `day` comes first, then the smaller `id`. Take an old question unless

- its likeness is 0; or
- a question that you have **taken** has exactly the same set of words; or
- you have already taken `per_kind` questions of its kind.

Stop when you have `k`.

**Return their ids from the least like to the most like**, the reverse of the order in which you took them: the model leans on what it read last.
