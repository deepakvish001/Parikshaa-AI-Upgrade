Step 2 of 7 for the company with the bicycle stands. Its lawyer keeps a master list: one record for every stand that the city has approved, with a permit number and the place. Nobody ever wrote the stand's number there. So the sheet of step 1 has to be matched with the master list, and a wrong match is worse than a question to Meenal.

**Write `match_stands(stands, master)`.** `stands` is the `stands` that `read_export` made. `master` is a list of `{"id", "place", "permit", "allowed"}`; `allowed` is how many cycles the permit allows.

Two functions are ready in the starter: `read_export` of step 1, which the program has already called for you, and `words(text)`, the set of words that matter in a place: `words("near Law Clg.")` is `{"law", "college"}`.

Match in two passes:

1. **By permit**: a stand and a record fit when both have the same permit **and** their places have at least one word in common. Permit numbers are typed by hand, and one wrong digit can be somebody else's permit.
2. **By place**, only for stands and records that pass 1 left over: they fit when `words` of both places are the same set, and it is not empty. The permits do not matter here.

In each pass, first find all that fit. Then make a pair only where the stand fits exactly one record **and** that record fits exactly one stand in this pass.

Return a dict:

- `pairs`: from the stand to the record's `id`.
- `ask`: for every stand without a pair, a list of at most 3 `id`s for Meenal to choose from. Take records without a pair that have the same permit as the stand or share a word with its place. Those with the same permit come first, then those that share more words, then the smaller `id`.
- `unseen`: the `id`s of all records without a pair.
