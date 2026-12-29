Change the accounting firm's API key without stopping any program that still uses the old one.

Last time the old key was simply switched off. Three programs stood still, and later a fourth, on a PC that nobody had on the list.

The ledger service lets **two keys live at once**. **Write `change_key(service, office, quiet, nights)`.**

- `service.keys()` returns the living keys, in **no special order**: `{"id": "K7", "made": 12, "last_used": 40}`. The numbers are days; `last_used` is `None` for a key that was never used. No two keys were made on the same day.
- `service.create()` makes a key today and returns its ID. If two keys live already, the service switches the **oldest** off at once.
- `service.revoke(key_id)` switches a key off for ever.
- `office.programs()` returns the programs on our list: `{"name": …, "key": …}`, with the ID of the key each uses.
- `office.set_key(name, key_id)` gives a program another key. `office.try_call(name)` lets it make one call now and returns the status.
- `office.today()` is today's number. `office.next_day()` waits until tomorrow; meanwhile the programs do their work.

Do this, in this order:

1. If one key lives, create the second. If two live, an earlier change stopped halfway: go on with these two and create none. The key made first is the old one.
2. Go through the list in its order. For each program that still uses the old key, set the new key, then try one call. If the status is not `200`, set the old key again and go on with the next program.
3. If any program had to be set back, **return `"not moved"`**. Both keys stay.
4. The old key may be revoked when `today - last_used` is `quiet` or more; for a key never used, count from the day it was made. If so, revoke it and **return `"done"`**. If not, wait a day and look again. Wait at most `nights` times in all; if the old key is still not quiet then, **return `"still used"`** and leave both keys.
