On the emergency call with a stock broker everybody reads out the same message: `gateway: login refused`, 2,300 times in ten minutes. The login team is under fire. But the most frequent error is seldom the cause. It is the place where most people knock. The cause made one line, earlier, in another service, and nobody has scrolled up to it.

You get:

- `calls`: for each service the list of the services that it calls directly, `{"gateway": ["login", "risk"], "login": ["vault"]}`. A service that is no key there calls none.
- `usual`: errors that the broker's logs show every day, as pairs `["risk", "slow answer"]` of service and text. Leave their lines out of everything.
- `lines`: the error lines of the morning in time order, `{"at": "09:15:02", "service": "gateway", "text": "login refused"}`. Lines of the same second stand in any order.
- `reach`: a number of seconds.

**The loudest error** is the pair of service and text with the most lines. If two have equally many, it is the one whose first line stands earlier in the list.

**A line can come from another line** if both are true:

- the other line is of the same service, or of a service that this one calls directly;
- the other line is not later than this one, and at most `reach` seconds earlier. The same second is allowed, wherever the line stands in the list.

Start at the **first** line of the loudest error. Go to every line it can come from, from those to every line they can come from, and so on.

**Write `first_cause(calls, usual, lines, reach)`.** Return `{"loudest": {"service": ..., "text": ..., "lines": ...}, "first": {"at": ..., "service": ..., "text": ...}}`. `lines` is how many lines the loudest error has. `first` is, of all the lines you reached and the one you started at, the line with the **earliest time**; at the same time, the one that stands first in the list. If only usual errors are left, return `None`.

`seconds_of("09:15:00")` is given in the starter.
