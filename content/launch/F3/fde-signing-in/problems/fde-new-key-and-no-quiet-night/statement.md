The key of Meher's accounting firm has stood in old logs for a year and must be changed. Last time they switched the old key off on a Sunday. On Monday three programs stood still, and at the end of the month a fourth, on a PC in the store room that nobody had on the list.

The ledger service lets **two keys live at once**. **Write `change_key(service, office, quiet, nights)`.**

- `service.keys()` returns the living keys, in **no special order**: `{"id": "K7", "made": 12, "last_used": 40}`. The numbers are days; `last_used` is `None` for a key that was never used. No two keys were made on the same day.
- `service.create()` makes a key today and returns its ID. If two keys live already, the service switches the **oldest** off at once to make room.
- `service.revoke(key_id)` switches a key off for ever.
- `office.programs()` returns the programs on our list: `{"name": …, "key": …}`, the ID of the key each uses.
- `office.set_key(name, key_id)` gives a program another key. `office.try_call(name)` lets it make one call now and returns the status.
- `office.today()` is today's number. `office.next_day()` waits until tomorrow; meanwhile the programs do their work.

What it must do, in this order:

1. If one key lives, create the second. If two live, somebody began this change earlier and stopped halfway: go on with these two and create none. The key made first is the old one.
2. Go through the list in its order. For each program that still uses the old key: set the new key, then try one call. If the status is not `200`, set the old key again, and go on with the next program.
3. If any program had to be set back, return `"not moved"`. Both keys stay.
4. The old key may be revoked when `today - last_used` is `quiet` or more; for a key never used, count from the day it was made. If it is so, revoke it and return `"done"`. If not, wait a day and look again. Wait at most `nights` times in all; if the old key is still not quiet then, return `"still used"` and leave both keys.
