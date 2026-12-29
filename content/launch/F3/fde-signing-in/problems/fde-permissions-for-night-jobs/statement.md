Find which calls would be refused today, and the fewest permissions to ask the client for.

The manager of a new client will allow an accounting firm's night jobs to use its ledger, but only once, and only what is needed.

**Write `check_access(rules, granted, calls)`.**

- `rules`: a list. Each rule says which call needs which permissions, **all of them**: `{"call": "GET /v1/clients/{client}/ledgers", "needs": ["ledgers.read"]}`.
- `granted`: one text, the permissions we already have, with spaces between them.
- `calls`: the calls of the night jobs, such as `"GET /v1/clients/C104/ledgers?page=2"`. A call that stands there twice is also listed twice in your answer.

The rules:

1. A call fits a rule when the method is the same and the paths have the same number of parts between the `/` signs, each part the same. A part in curly brackets, such as `{client}`, fits any one part. What follows a `?` in a call does not count.
2. **The first rule in the list that fits is the one that counts.**
3. A permission that ends in `.write` also counts as the same one with `.read`: `ledgers.write` counts as `ledgers.read`. Nothing else counts for anything else: `ledgers.read.totals` is a different word.

**Return a dict** with three lists:

- `refused`: the calls that would be refused today, in the order of `calls`
- `unknown`: the calls that fit no rule, in the order of `calls`
- `ask`: the permissions to ask for, sorted, as few as possible. If, say, `ledgers.write` is on the list, `ledgers.read` must not be.
