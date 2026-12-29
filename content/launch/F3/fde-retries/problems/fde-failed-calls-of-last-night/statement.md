A sweet shop sends its parcels with a courier. Every morning Meena opens a log of last night's failed calls to the courier's API and presses "Repeat" on all of them. Last week that booked eleven pickups twice, and the calls with a wrong address failed again as before.

**Write `sort_failures(calls)`.** Return a dict with three lists of call `id`s, each in the order of the log:

- `"again"`: the program may repeat the call by itself;
- `"check"`: a person must first ask the courier whether it was done;
- `"fix"`: repeating changes nothing, somebody must correct the call.

A call has `id`, `method`, and either an `error` or a `status`. It may have an `idem_key`: with such a key the courier does the work only once, however often the call comes. The key may be missing, `null` or `""`, and all three mean that there is no key.

1. **Certainly not done**: `error` is `"refused"` (no connection), or `status` is `408`, `429` or `503`. Put it in `again`.
2. **Nobody knows**: `error` is `"timeout"`, or `status` is `500`, `502` or `504`. Put it in `again` when doing it twice is harmless: the method is `GET`, `PUT` or `DELETE`, or the call has a key. Otherwise put it in `check`.
3. **Every other status**: put it in `fix`.
