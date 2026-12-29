A law firm of eighty people has a helper that answers from the case files. Meera, an intern, asks about bail orders. She may open twelve files that mention bail, but the helper shows her one file, or none. A senior partner asks the same and gets a full list.

The old search took the best `k` files of the whole firm first, and only then threw out those that Meera may not open. You write it again.

**Write `search(files, person, words, k)`.** Return the IDs of the best `k` files **among those that this person may open**, best first.

- A file is a dict: `id`, `text` (small letters, words separated by one space) and `readers`, a list of names of people and of groups.
- `person` is `{"name": ..., "groups": [...]}`. Group names begin with `@`, people's names do not. The person may open a file when `readers` holds their name or at least one of their groups.
- Some files came over from the old system half finished: `readers` is missing, or it is `null` (`None` in Python). **Nobody** may open such a file until a clerk mends it. An empty list means nobody too.
- A file's score is the number of **different** words of `words` that stand in its text as whole words. The word `bail` is not in the text `the bailiff came`. How often a word stands there does not matter.
- A file with a score of 0 is not a result. A higher score is better; with equal scores the smaller `id` (compared as text) comes first.

If the person may open fewer than `k` such files, return those there are.
