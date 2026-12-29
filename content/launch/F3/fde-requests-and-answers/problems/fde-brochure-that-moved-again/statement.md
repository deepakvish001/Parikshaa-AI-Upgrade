Every flat on the portal has a link to the builder's brochure. The builder has moved the files three times and left a "go there" at each old address. One brochure now sends the portal round in a circle, and the files stand on a hired server, which must not see the portal's key.

**Write `fetch(client, url, key, limit)`.** `client.get(url, key)` makes one call and returns a dict with `status` and perhaps `location`. Pass `None` instead of the key to send none.

Call `url` first. While the status is `301`, `302`, `303`, `307` or `308`, look at `location` and go through these rules in order:

1. `location` is missing or empty: stop with `lost`.
2. Work out the next address. `location` can be a whole address or a relative one, like `/files/a.pdf`, `b.pdf`, `../b.pdf` or `//files.example/a.pdf`; it is relative to the address that you called **last**. `urljoin` is imported for you.
3. You have already called exactly this address: stop with `loop`.
4. You have already followed `limit` redirects: stop with `too many`.
5. Otherwise call the next address.

Every other status ends the walk with `done`, a `404` or a `304` too.

**The key.** Send it only to an address with the same scheme **and** the same host (with its port) as the first `url`. All others get `None`. If the walk comes back to the first host, it gets the key again.

Return a dict with `result`, one of the four words above; `status`, the last status; and `url`, the last address you called.
