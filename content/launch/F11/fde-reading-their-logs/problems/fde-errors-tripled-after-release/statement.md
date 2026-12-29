A stock broker has four gateway servers. Your team put version 2 on them this morning, **one server after the other**, just when the market opened. At ten the broker's manager writes: "Errors tripled after your release. Take it back!"

It may be true. But after the opening there are also many more orders, and with more orders come more errors of every kind. You compare **shares**, not counts.

**Write `compare_release(servers, requests, least)`.**

- `servers` is a dict: each server's name with the time at which version 2 started on it, `"HH:MM:SS"`, or `null` if it still runs the old version.
- `requests` holds one record for each request: `{"at": "09:20:03", "server": "gw1", "code": "E42"}`. `code` is `null` when the request went well. The records can stand in any order.
- `least` is the smallest number of errors that is worth talking about.

A request belongs to **after** if its time is at or later than the start of version 2 **on its own server**; otherwise it belongs to **before**.

A code is **worse** if both are true:

- it appears at least `least` times after;
- its share of all requests after is **more than twice** its share of all requests before. (The share is the number of requests with this code, divided by all requests of that side, good ones included. A code that never appeared before has the share 0 there.)

If one of the sides has no requests at all, nothing can be compared, and no code is worse.

Return `{"before": ..., "after": ..., "worse": [...]}`: the number of requests of each side, and for each worse code `{"code": ..., "before": ..., "after": ...}` with its counts. Sort `worse` by the count after, biggest first; equal counts by code. Compare exactly: "exactly twice" is not worse.
