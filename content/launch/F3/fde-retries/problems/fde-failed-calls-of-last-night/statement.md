Sort last night's failed courier calls by what to do with each.

A sweet shop's clerk pressed "Repeat" on all of them. Eleven pickups were booked twice, and calls with a wrong address failed again.

**Write `sort_failures(calls)`.** A call has `id`, `method`, and either an `error` or a `status`. It may have an `idem_key`: with it the courier does the work only once, however often the call comes. A missing key, `null` or `""` means no key.

1. **Certainly not done**: `error` is `"refused"` (no connection), or `status` is `408`, `429` or `503`. It goes in `again`.
2. **Nobody knows**: `error` is `"timeout"`, or `status` is `500`, `502` or `504`. It goes in `again` if the method is `GET`, `PUT` or `DELETE`, or the call has a key. Otherwise in `check`.
3. **Every other status** goes in `fix`.

**Return a dict with three lists of call `id`s**, each in the order of the log:

- `"again"`: the program may repeat the call;
- `"check"`: a person must first ask the courier;
- `"fix"`: somebody must correct the call.
