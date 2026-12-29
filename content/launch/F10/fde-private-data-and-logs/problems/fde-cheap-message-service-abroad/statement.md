A pathology lab sends report messages, bills and reminders through outside services. A new one is very cheap. "Its servers are in India," says the salesman. The lab's lawyer asks a longer question: where are the backups, and from where does the support staff look at the data?

**Write `pick_service(fields, services, kinds, allowed, home)`.** It picks the service for one kind of message.

- `fields`: the names of the fields the message holds.
- `kinds`: the kind of each field the lawyer has sorted, such as `{"name": "person", "hb": "health", "centre": "open"}`.
- `allowed`: for each kind, the countries where it may be. `["*"]` means anywhere.
- A field that is **not in `kinds`** may be in `home` only, until the lawyer has looked at it.

Each service has a `name`, a `price`, and three lists of countries: `stores`, `backups` and `support`. An empty list means there is no such place. A **missing** list means that the service has not answered: that place is `"?"`, which is allowed only where `*` is.

A service is fit when **every** place in its three lists is allowed for **every** field. Return a dict:

- `service`: the name of the fit service with the lowest `price`; for equal prices the one that comes first in the list; `None` if none is fit.
- `why_not`: for each service that is not fit, its name and the places that are not allowed, sorted and without repeats.
