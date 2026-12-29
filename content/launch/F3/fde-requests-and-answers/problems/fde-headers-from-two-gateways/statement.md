A builder's sales system stands behind two gateways, one in Pune and one in Surat. Pune writes `X-Request-Id`, Surat writes `x-request-id`. The portal's code finds the request number on some days only, and after a login one of the two cookies is lost.

**Write `tidy_headers(pairs)`.** `pairs` is a list of `[name, value]` in the order in which the lines arrived. Return a dict that the rest of the program can use without surprises:

- A key is the name in small letters. `ETag`, `Etag` and `etag` are one header.
- Spaces and tabs at both ends of a value are removed. A value may be empty after that; it still counts.
- A header that came more than once has its values joined with `", "` in the order of arrival.
- `content-type`, `content-length` and `retry-after` can have only one value. If one of them came more than once, keep the first.
- `set-cookie` is never joined, because a cookie has commas of its own. Its value is always a **list** of texts, also when it came once.
