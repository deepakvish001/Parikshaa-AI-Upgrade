Fetch a web page only if its address, and every address it redirects to, is allowed.

A grocer's agent opened the fake page `https://rates.mandi.example.free-page.example/daily`. The check only asked whether the address begins with `https://rates.mandi.example`.

**Write `open_page(web, rules, url)`.** Each rule is a dict with `host` and `path`. `web.get(url)` fetches a page and returns `{"status": ...}`; for a status of `301`, `302`, `303`, `307` or `308` there is also `"to"`, the address to go to next. `urlsplit`, `urljoin` and `unquote` are imported for you.

An address is **allowed** when all of this holds:

1. It has only the characters from `!` to `~` and no `\`.
2. Scheme `https`, port missing or `443`, and no `@` between the `//` and the path.
3. Decode the `%xx` in the path **once** (`unquote`). The result has no `%` and no `\`, and no part between slashes is `..`. An empty path is `/`.
4. Host and path both fit the same rule:
   - **Host**: in small letters and without one dot at its end, it is equal to `host`. A `host` that begins with `*.` fits every name that ends with the rest, dot included: `*.mandi.example` fits `pune.mandi.example`, not `mandi.example`.
   - **Path**: the decoded path is equal to `path` or below it: `/daily` fits `/daily` and `/daily/dal`, not `/daily-old`. The path `/` fits everything.

Check the address **before every fetch**. After a redirect the next address is `urljoin(url, to)`, with the `url` just fetched. Follow at most 5 redirects.

**Return** one of these:

- `{"ok": True, "status": ..., "url": ...}` for the last page.
- `{"ok": False, "blocked": address}` for the first address that is not allowed, without fetching it.
- `{"ok": False, "why": "too many"}` when the sixth redirect comes.
