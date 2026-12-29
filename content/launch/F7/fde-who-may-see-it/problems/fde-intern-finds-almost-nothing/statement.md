**Write `search(files, person, words, k)`: find the best `k` files among those that this person may open.**

A law firm's old search took the best `k` files of the whole firm first, and only then threw out the closed ones. An intern who may open twelve fitting files saw one, or none.

- A file is a dict: `id`, `text` (small letters, words separated by one space) and `readers`, a list of names of people and groups.
- `person` is `{"name": ..., "groups": [...]}`. Group names begin with `@`, people's names do not.

Rules:

1. The person may open a file when `readers` holds their name or at least one of their groups.
2. If `readers` is missing, is `null` (`None` in Python) or is an empty list, **nobody** may open the file.
3. A file's score is the number of **different** words of `words` that stand in its text as whole words, however often. `bail` is not in the text `the bailiff came`.
4. A file with a score of 0 is not a result.
5. A higher score is better. With equal scores the smaller `id` (compared as text) comes first.

**Return the list of the IDs, best first.** If there are fewer than `k` such files, return those there are.
