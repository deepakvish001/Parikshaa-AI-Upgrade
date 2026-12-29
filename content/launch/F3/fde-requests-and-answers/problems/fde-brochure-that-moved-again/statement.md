Follow the redirects from a brochure's link to the file, and send our key only to the first host.

The builder has moved the files three times, and one brochure now sends the portal round in a circle. The files stand on a hired server that must not see the portal's key.

**Write `fetch(client, url, key, limit)`.** `client.get(url, key)` makes one call and returns a dict with `status` and perhaps `location`. Pass `None` instead of the key to send none.

Call `url` first. While the status is `301`, `302`, `303`, `307` or `308`, go through these rules in order:

1. `location` is missing or empty: stop with `lost`.
2. Work out the next address. `location` is a whole address or a relative one: `/files/a.pdf`, `b.pdf`, `../b.pdf` or `//files.example/a.pdf`. It is relative to the address you called **last**. `urljoin` is imported.
3. You have already called exactly this address: stop with `loop`.
4. You have already followed `limit` redirects: stop with `too many`.
5. Otherwise call the next address.

Every other status, also `404` or `304`, ends with `done`.

**The key** goes only to an address with the same scheme **and** the same host (with its port) as the first `url`, also when the walk comes back there. All others get `None`.

**Return** a dict with `result` (one of the four words), `status` (the last status) and `url` (the last address you called).
