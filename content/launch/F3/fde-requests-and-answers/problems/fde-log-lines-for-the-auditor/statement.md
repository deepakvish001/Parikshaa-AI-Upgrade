The portal writes every request to the builder's sales system into a log, so that support can see what was sent. The builder's auditor opened the log and found buyers' phone numbers and the portal's own key. Support says: "We still need the lines. Without them we are blind."

**Write `safe_copy(request)`.** `request` has `method`, `url`, `headers` (a list of `[name, value]`) and `body` (a text or `None`). Return a dict with the same four fields, made safe. The mask is always the text `***`.

The starter gives you `PRIVATE`: `name`, `phone`, `email`, `pan`, `token`, `key`. **Names are compared without regard to capital letters, and as a whole**: `project_name` is not private.

- **Headers.** The value of `authorization` keeps its first word when there is more behind it: `Bearer ***`. A value of one word becomes `***`. The values of `cookie` and `x-api-key` become `***`. Names, order and all other headers stay.
- **URL.** After the `?` stand pieces with `&` between them. In a piece `name=value` whose name is in `PRIVATE`, the value becomes `***`, an empty one too. Every other character of the URL stays as it is.
- **Body.** `None` stays `None`. If the text is a JSON object or list, return the opened **value** (not a text), at any depth changed like this:
  - a field whose name is in `PRIVATE` gets `***`, whatever it holds, also an object or a list. Only `None` stays `None`, because support must see that nothing was sent;
  - in every other text value, each run of 10 or more digits becomes `***`: staff write phone numbers into remarks.
- Any other body, also a bare JSON number or text, becomes `<N bytes>`, with its size in UTF-8.
