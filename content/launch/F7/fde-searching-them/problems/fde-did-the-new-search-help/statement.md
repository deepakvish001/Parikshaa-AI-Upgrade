Compare an old and a new search on a small set of marked questions.

You changed a helpline's search, and its head asks: "Better for whom?" Two operators wrote down for real questions which circulars must be found.

**Write `compare(questions, before, after, k)`.**

- Each question has `id`, `lang` and `needs`. `needs` is a list, one **need** for each fact asked for. A need is a list of circular IDs, **any one** of which is enough (Hindi or English copy). Empty `needs` means that the circulars cannot answer: the right result is none.
- `before` and `after` are dicts from question ID to the circular IDs that the search returned, best first. If a search failed, the ID is **missing**; count that as an empty list.

A need is **met** when at least one of its IDs is among the first `k` results.

**Return a dict with:**

- `recall`: a dict with `all` and every `lang` of the set, each with a pair `[old, new]`. A value is 100 times the needs met, divided by all needs of these questions, as a whole percent **rounded half up**: `(200 * met + total) // (2 * total)`. A language without any need is left out; with no need in the whole set, `recall` is `{}`;
- `worse`: the IDs of the questions with **fewer** needs met by the new search than by the old one, in the order of `questions`;
- `made_up`: a pair `[old, new]`: how many of the questions with empty `needs` still got one or more results.
