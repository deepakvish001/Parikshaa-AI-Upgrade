You changed the helpline's search. The vendor's demo looks better, but the helpline's head asks: "Better for whom?" So the two best operators took real questions and wrote down which circulars must be found. Now you run the old and the new search on this small set.

Each question has `id`, `lang` and `needs`. A question may need several facts: the amount *and* the form. So `needs` is a list, and each **need** is a list of circular IDs, **any one** of which is enough (the Hindi copy or the English copy). A need is **met** when at least one of its IDs is among the first `k` results. An empty `needs` marks a question that the circulars cannot answer: the right result is no result at all.

`before` and `after` are dicts from the question's ID to the list of circular IDs that the search returned, best first. When a search failed on a question, its ID is **missing** there; count that as an empty list.

**Write `compare(questions, before, after, k)`.** Return a dict with:

- `recall`: a dict with `all` and every `lang` of the set, each with a pair `[old, new]`. A value is 100 times the needs met, divided by all needs of these questions, as a whole percent **rounded half up**. A language with no need at all is left out; without any need in the whole set, `recall` is `{}`;
- `worse`: the IDs of the questions with **fewer** needs met by the new search than by the old one, in the order of `questions`;
- `made_up`: a pair `[old, new]`: how many of the questions with empty `needs` still got one or more results.

Half up in whole numbers is `(200 * met + total) // (2 * total)`. The program around your function reads the cases and prints your dict.
