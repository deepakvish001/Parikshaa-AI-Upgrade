Find the resumes where an AI reader got a list wrong, when each field has its own rule for "the same list".

A recruitment desk fills posts in hotels. For languages the order does not matter. For cities it does: the first is where the person wants to go.

**Write `wrong_lists(kinds, resumes)`.** `kinds` gives the rule for each field:

- `"set"`: neither the order nor how often an item is there matters (languages).
- `"bag"`: the order does not matter, but how often does (jobs: two at the same hotel are two).
- `"list"`: the same items in the same order, equally often (wished cities).

Every resume has `id`, `key` (what the desk found) and `read` (what the reader found). Both are dicts from a field's name to its list. A field that is not there, or is `None`, is an empty list.

An item is a text or a record such as `{"at": "Hotel Sagar", "from": 2019}`. Texts are the same when all letters are. Records are the same when they have the same names and values, in any order of the names. The number `2019` and the text `"2019"` differ.

**Return a dict** from every field in `kinds` to the ids of the resumes whose list is wrong, in the order of `resumes`.
