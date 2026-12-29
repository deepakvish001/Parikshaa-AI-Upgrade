Turn a list of HTTP header lines into one dict that is always written the same way.

A builder's system stands behind two gateways: one writes `X-Request-Id`, the other `x-request-id`. So the portal finds the request number on some days only, and after a login one of the two cookies is lost.

**Write `tidy_headers(pairs)`.** `pairs` is a list of `[name, value]` in the order of arrival. **Return a dict** by these rules:

- A key is the name in small letters. `ETag`, `Etag` and `etag` are one header.
- Remove spaces and tabs at both ends of a value. A value that is empty after that still counts.
- If a header came more than once, join its values with `", "` in the order of arrival.
- `content-type`, `content-length` and `retry-after` can have only one value. If one came more than once, keep the first.
- `set-cookie` is never joined, because a cookie has commas of its own. Its value is always a **list** of texts, also when it came once.
