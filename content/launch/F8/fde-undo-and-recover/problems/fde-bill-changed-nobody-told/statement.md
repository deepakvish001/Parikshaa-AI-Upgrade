The rental's agent changes bills: a late fee, a refund for a scratched table. After each change the customer gets an SMS. The machine under the agent is old and stops now and then. Ananya paid a late fee twice, because it was added again after a restart. Joseph never heard of his. And one SMS named a bill that was never right.

**Write `run(store, sms, changes)`.** The program calls it at the start and again after every stop, always with the same list `changes`. A stop can come right after any `write` or `send`: the call has done its work, and your function simply ends there. Only `store` survives.

- `store.read(key)` returns the value under `key`, or `None`.
- `store.write({key: value, ...})` saves all these pairs **together**, or none of them. Keys are texts, values are JSON.
- The bill of order `R-88`, a whole number of rupees, stands under the key `bill:R-88`. All other keys are yours.
- `sms.send(key, phone, text)` returns `True`, or `False` if the line is busy; then nothing was sent, and it may work a second later. If the SMS company knows `key` already, it sends nothing and says `True`. So the same key never gives a second SMS.

A change is `{"id": "C-1", "order": "R-88", "add": 300, "what": "late fee", "phone": "ends 41"}`; `add` may be negative. When everything has run:

1. Every change is in its bill **exactly once**, in the order of the list.
2. For every change exactly one SMS has gone out: `R-88: late fee 300, bill 1800`. The number after `bill` is the bill **right after this change**, even if the SMS goes out much later.
3. The SMS to one phone go out in the order of the changes. If a line is busy, leave this SMS and all later ones to the **same phone** for the next call of `run`. Do not try them again in this one.
4. When nothing is left to do, `run` makes no `write` and no `send`.
