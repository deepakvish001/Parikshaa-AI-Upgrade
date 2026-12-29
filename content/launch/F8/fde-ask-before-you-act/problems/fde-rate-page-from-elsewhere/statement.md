A wholesale grocer's agent reads the day's rates from three web pages. One morning it opened `https://rates.mandi.example.free-page.example/daily`, a page that somebody had put up to look like the real one, and planned the week with its rates. The check had been: "does the address begin with `https://rates.mandi.example`?"

**Write `open_page(web, rules, url)`.** Each rule is a dict with `host` and `path`. `web.get(url)` fetches a page and returns `{"status": ...}`; for a status of `301`, `302`, `303`, `307` or `308` there is also `"to"`, the address to go to next.

An address is **allowed** when all of this holds:

1. It has only the characters from `!` to `~` and no `\`.
2. Its scheme is `https`, its port is missing or `443`, and there is no `@` between the `//` and the path.
3. Decode the `%xx` in the path **once** (`unquote`). The result has no `%` and no `\`, and when you cut it at the slashes, no part is `..`. An empty path is `/`.
4. For some rule both fit. **Host**: in small letters and without one dot at its end, it is equal to `host`. A `host` that begins with `*.` stands for every name that ends with the rest, dot included: `*.mandi.example` fits `pune.mandi.example`, but not `mandi.example`. **Path**: the decoded path is equal to `path` or lies below it: `/daily` fits `/daily` and `/daily/dal`, but not `/daily-old`. The path `/` fits everything.

Check the address **before every fetch**. After a redirect the next address is `urljoin(url, to)`, where `url` is the address just fetched. Follow at most 5 redirects.

Return `{"ok": True, "status": ..., "url": ...}` for the last page, or `{"ok": False, "blocked": address}` for the first address that is not allowed, without fetching it, or `{"ok": False, "why": "too many"}` when the sixth redirect comes. `urlsplit`, `urljoin` and `unquote` are imported for you.
