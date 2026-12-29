Make a copy of a request that is safe to write into a log.

The portal logs every request to the builder's sales system. An auditor found buyers' phone numbers and the portal's own key there, but support still needs the lines.

**Write `safe_copy(request)`.** `request` has `method`, `url`, `headers` (a list of `[name, value]`) and `body` (a text or `None`). **Return a dict with the same four fields**, made safe. The mask is always the text `***`.

The starter gives you `PRIVATE`: `name`, `phone`, `email`, `pan`, `token`, `key`. **Compare names without regard to capital letters, and as a whole**: `project_name` is not private.

- **Headers.** `authorization` keeps its first word when more stands behind it: `Bearer ***`. A value of one word becomes `***`. So do the values of `cookie` and `x-api-key`. Names, order and other headers stay.
- **URL.** After the `?` stand pieces with `&` between them. In a piece `name=value` with a name in `PRIVATE`, the value becomes `***`, an empty one too. All other characters stay.
- **Body.** `None` stays `None`. If the text is a JSON object or list, return the opened **value** (not a text), changed at any depth:
  - a field with a name in `PRIVATE` gets `***`, also when it holds an object or a list. Only `None` stays `None`: support must see that nothing was sent;
  - in every other text value, each run of 10 or more digits becomes `***`: staff write phone numbers into remarks.
- Any other body, also a bare JSON number or text, becomes `<N bytes>`, with its size in UTF-8.
