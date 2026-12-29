Pick the cheapest message service that keeps every field only in countries where it may be.

A pathology lab sends report messages through outside services. Its lawyer asks where the data and the backups are, and from where the support staff looks at them.

**Write `pick_service(fields, services, kinds, allowed, home)`.**

- `fields`: the names of the message's fields.
- `kinds`: the kind of each sorted field, such as `{"name": "person", "hb": "health", "centre": "open"}`.
- `allowed`: for each kind, the countries where it may be. `["*"]` means anywhere.
- `home`: the only country for a field that is **not in `kinds`**.
- `services`: each has a `name`, a `price`, and three lists of countries: `stores`, `backups`, `support`.

An empty list means no such place. A **missing** list means the service has not answered: that place is `"?"`, allowed only where `*` is.

A service is fit when **every** place in its three lists is allowed for **every** field. **Return a dict:**

- `service`: the name of the fit service with the lowest `price`; for equal prices the first in the list; `None` if none is fit.
- `why_not`: for each service that is not fit, its name and the places not allowed, sorted, without repeats.
