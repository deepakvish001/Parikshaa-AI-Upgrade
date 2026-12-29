Tomorrow Kabir visits a tea estate that is a new client of his accounting firm. The estate's manager will allow the firm's night jobs to use its ledger, but only once, and only what is needed. So Kabir must know today what to ask for.

A permission is a word such as `ledgers.read`. The ledger service gives a list of rules. A rule says which call needs which permissions, **all of them**: `{"call": "GET /v1/clients/{client}/ledgers", "needs": ["ledgers.read"]}`.

**Write `check_access(rules, granted, calls)`.** `granted` is one text: the permissions we already have, with spaces between them. `calls` are the calls of the night jobs, such as `"GET /v1/clients/C104/ledgers?page=2"`.

- A call fits a rule when the method is the same and the paths have the same number of parts between the `/` signs, each part the same. A part in curly brackets, such as `{client}`, fits any one part. What follows a `?` in a call does not count.
- **The first rule in the list that fits is the one that counts.**
- Whoever may write may also read: `ledgers.write` also counts as `ledgers.read`. Nothing else counts for anything else. `ledgers.read.totals` is a different word.

Return a dict with three lists:

- `refused`: the calls that would be refused today, in the order of `calls`
- `unknown`: the calls that fit no rule, in the order of `calls`
- `ask`: the permissions to ask for, sorted, as few as possible. If `ledgers.write` is on the list, `ledgers.read` must not be.
