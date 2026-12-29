## Problem

**Move the key from the query of a link into the `Authorization` header.**

```text
Input
2
{"url": "https://ledger.example/v1/vouchers?page=2&api_key=blue7&city=Pune", "headers": {"Accept": "application/json"}}
{"url": "https://ledger.example/v1/clients?API_KEY=drawer7", "headers": {}}

Output
{"headers": {"Accept": "application/json", "Authorization": "Bearer blue7"}, "url": "https://ledger.example/v1/vouchers?page=2&city=Pune"}
{"headers": {"Authorization": "Bearer drawer7"}, "url": "https://ledger.example/v1/clients"}
```

In case 1 the field `api_key=blue7` leaves the link and becomes `Bearer blue7`. In case 2 it was the only field, so the `?` goes as well.

## Understand The Problem

- `url` may have no query at all.
- `note=` and `flag` are fields too, although they hold nothing.
- `headers` may already carry a sign-in, under any capital letters.

> **Note:** After this change the old key must still be replaced, because it is in the old logs. That comes later in this chapter.

## Coming Up With The Solution

### Example 1: a link with a look-alike

`?api_key_date=5&api_key=k%2F1` has two pieces. The first has another name and is kept. The second is the key; `%2F` is `/`, so the header is `Bearer k/1` and the link ends in `?api_key_date=5`.

**Why this example?** It shows that the whole name is compared, not its beginning.

### Brute force

Search the whole link with a pattern that wants `?` or `&` before the name, cut the match out and mend the joint. It works, but the first, middle and last field each need care.

### Optimal

Cut the query at every `&`. A piece is the key when its name, in small letters, is exactly `api_key`. All other pieces go into a list untouched, and joining them gives the new query. No joint has to be mended.

## Writing The Solution

Read the input, call `clean_request`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case and the extra space is O(n).

Common mistake: Reading the query with a library and writing it again. The link looks the same to the eye, but `note=` is lost and `%20` turns into `+`.

**Take out what must go, and leave every other letter alone.**
