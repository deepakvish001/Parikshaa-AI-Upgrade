Start at the most frequent error in a log and trace it back to the earliest line that can have caused it.

At a stock broker everybody reads out `gateway: login refused`, 2,300 times in ten minutes, and blames the login team. But the most frequent error is seldom the cause.

**Write `first_cause(calls, usual, lines, reach)`.**

- `calls`: for each service the services it calls directly, `{"gateway": ["login", "risk"], "login": ["vault"]}`. A service that is no key calls none.
- `usual`: everyday errors as pairs `["risk", "slow answer"]` of service and text. Ignore their lines completely.
- `lines`: error lines in time order, `{"at": "09:15:02", "service": "gateway", "text": "login refused"}`. Lines of the same second stand in any order.
- `reach`: a number of seconds.

**Rules**

1. **The loudest error** is the pair of service and text with the most lines. On a tie, the one whose first line stands earlier in the list.
2. **A line can come from another line** of the same service, or of a service it calls directly. That line must be at most `reach` seconds earlier. The same second is allowed, wherever the line stands; later is not.
3. Start at the **first** line of the loudest error. Go to every line it can come from, then on from those, and so on.

**Return** `{"loudest": {"service": ..., "text": ..., "lines": ...}, "first": {"at": ..., "service": ..., "text": ...}}`. Here `lines` is the loudest error's number of lines. `first` is the line with the **earliest time** among the start and all reached lines; on a tie, the first in the list. If only usual errors are left, return `None`.

The starter gives `seconds_of("09:15:00")`.
