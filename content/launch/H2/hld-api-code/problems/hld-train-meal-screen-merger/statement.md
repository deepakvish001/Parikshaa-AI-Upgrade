**Write a function `screen(fields, needs, deadline, call)` that fills one screen of a train food app from up to three services by the deadline, with or without all answers.**

- `fields` lists what the screen shows, without repeats. In `trip.station`, `trip` is the service and `station` the name.
- `needs` is a dict. `{"kitchen": "trip.station"}` says that `kitchen` is called only with the value of `trip.station` in hand. Other services need nothing. Needs can form a chain, never a circle.
- `call(service, names, given)` asks a service and returns `(ms, data)` at once: `ms` (at least 1) is how long the answer takes, and `data` is a dict with a value for each name, or `None` if the service failed. `given` is the needed value, or `None`.

**The calls.** Call each service at most once, with a list of all names wanted from it, each once, in any order. Wanted are the names on the screen, and the needed field of each service you want. Call no other service. Services work side by side: one without a need starts at time 0, any other when its value comes.

**The reasons.** An answer that comes at the deadline still counts. An answer or a failure after it is `late`. A failure by the deadline is `failed`. If the needed value has not come before the deadline (exactly at the deadline is too late), do not call: the service is `skipped`.

**Return a dict:**

- `data`: only the fields of `fields`, in that order, each with its value or `None`.
- `why`: for each field without a value, `late`, `failed` or `skipped`.
- `partial`: `True` if `why` has an entry, else `False`.
- `ms`: the time at which every call has answered or failed; `deadline` if any call is late.

**In Java, C++ and JavaScript.**

- Java: `screen` is a static method of `Merger`. Ask a service with `services.call(service, names, given)`, which returns an `Answer` with `answer.ms()` and `answer.data()`. Return a `Screen` whose `data` is a `LinkedHashMap`, so that the order stays.
- C++: `call(service, names, given)` returns an `Answer` with `answer.ms` and `answer.data`. Return a `Screen` whose `data` is a list of pairs of field and value.
- JavaScript: `call` returns an array `[ms, data]`. `needs` and both `data` are objects; return `{ data, why, partial, ms }`.
- In Java and C++ every value is a string, even a number. `None` is `null` in Java and JavaScript, and `nullopt` in C++: for `given`, for the `data` of a failed service and for a field without a value.
