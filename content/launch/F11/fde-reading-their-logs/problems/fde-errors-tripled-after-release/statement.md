Find the error codes that got worse after a release, by their share of the requests, not their count.

At a stock broker's opening your team put version 2 on four gateway servers, **one after the other**. The manager writes: "Errors tripled. Take it back!" But orders also grew.

**Write `compare_release(servers, requests, least)`.**

- `servers`: each server's name with the start of version 2 on it, `"HH:MM:SS"`, or `null` if it still runs the old version.
- `requests`: records in any order, `{"at": "09:20:03", "server": "gw1", "code": "E42"}`. `code` is `null` when the request went well.
- `least`: the fewest errors worth talking about.

**Rules**

1. A request is **after** if its time is at or later than the start of version 2 **on its own server**, otherwise **before**.
2. A code's share of a side is its requests divided by all requests of that side, good ones included. A code that never appeared there has the share 0.
3. A code is **worse** if it appears at least `least` times after, and its share after is **more than twice** its share before. Compare exactly: "exactly twice" is not worse.
4. If one side has no requests, no code is worse.

**Return** `{"before": ..., "after": ..., "worse": [...]}`: the number of requests of each side, and for each worse code `{"code": ..., "before": ..., "after": ...}` with its counts. Sort `worse` by the count after, biggest first, then by code.
