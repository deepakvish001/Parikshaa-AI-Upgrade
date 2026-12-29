## Problem

**Keep many clients' tokens so that no client ever sees another's ledger.**

```text
Input
1
{"clients": [{"id": "C104", "name": "Kavita Stationers"}, {"id": "C7", "name": "Lotus Cement"}], "life": 600, "needs": {"/cash-book": "read"}, "opens": {}, "mixed": {}, "events": [{"at": 0, "do": "fetch", "client": 0, "scope": "read", "path": "/cash-book"}, {"at": 5, "do": "fetch", "client": 1, "scope": "read", "path": "/cash-book"}, {"at": 9, "do": "fetch", "client": 0, "scope": "read", "path": "/cash-book"}, {"at": 20, "do": "drop", "client": 0}, {"at": 21, "do": "fetch", "client": 0, "scope": "read", "path": "/cash-book"}]}

Output
{"calls": 5, "results": ["/cash-book of C104", "/cash-book of C7", "/cash-book of C104", "/cash-book of C104"], "signins": 3}
```

`C104` and `C7` sign in for themselves. The dropped token costs one more sign-in and one more call, so there are 3 and 5.

## Understand The Problem

- `opens` and `mixed` are faults of others. They happen, and the desk is the last place to notice them.
- `signins` and `calls` are printed, so a careful desk that never keeps a token is wrong as well.
- `"wrong client"` is not mended by asking again.

> **Note:** In a real firm a "wrong client" must also reach a person at once: somebody clicked "Allow" for the wrong shop.

## Coming Up With The Solution

### Example 1: two clients called Sharma Traders, `C1` and `C10`

`C1` reads, and its token is kept under (`C1`, `read`). `C10` reads: there is nothing under (`C10`, `read`), so it signs in. Kept under the name, `C10` would have received the rows of `C1`.

**Why this example?** The error is quiet: status `200`, proper rows, wrong shop.

### Brute force

Write each sign-in into a diary, and search the whole diary for a line with the same client, the same scope and enough life. Right, but each fetch reads the whole day.

### Optimal

A dict under the pair (ID, scope) finds the line at once. One helper gives a token or the reason why there is none, and `fetch` calls it at most twice. Two comparisons guard the two doors: the sign-in's `client` before keeping, the answer's `client` before returning.

## Writing The Solution

Make one `LedgerDesk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(e) per case, and O(kept tokens) for a leave and the extra space is O(clients · scopes).

Common mistake: Checking only the first door. When the service itself mixes up two ledgers, only the check of the rows helps.

**The key says whose token it is; the answer says whose data it is; check both.**
