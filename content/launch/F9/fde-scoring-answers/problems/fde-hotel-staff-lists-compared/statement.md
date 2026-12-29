A recruitment desk fills posts in hotels. The reader takes lists from each resume, and Lobsang at the desk compares them with his own. "He wrote Hindi, Nepali. The reader wrote Nepali, Hindi. That is not a mistake! But for the cities it is one: the first city is where the person wants to go."

**Write `wrong_lists(kinds, resumes)`.** `kinds` says for each field how its lists are compared:

- `"set"`: order does not matter, and neither does how often an item is there (languages).
- `"bag"`: order does not matter, but how often does (jobs: a cook who worked twice at the same hotel has two jobs).
- `"list"`: the same items in the same order, equally often (wished cities).

Every resume is a dict with `id`, `key` (what Lobsang found) and `read` (what the reader found). Both are dicts from a field's name to its list. A field that is not there, or is `None`, is an empty list.

An item is a text or a small record such as `{"at": "Hotel Sagar", "from": 2019}`. Two texts are the same when all their letters are. Two records are the same when they have the same names with the same values; in which order the names are written does not matter. The number `2019` and the text `"2019"` are different values.

Return a dict that gives for every field in `kinds` the ids of the resumes whose list is wrong, in the order of `resumes`.
