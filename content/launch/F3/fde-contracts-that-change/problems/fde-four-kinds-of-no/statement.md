A stone quarry asks the railway's API for empty wagons. Behind the API stand four programs from different years, and each says "no" in its own form. The clerk at the quarry sees only "Something went wrong", even when the railway has clearly written what to do.

**Write `read_error(status, body)`.** `status` is the HTTP status, `body` the text of the answer. Return `None` if the answer is no error. Otherwise return one form: a dict with `code`, `message` and `again`.

If the body is a JSON **object**, the first of these that fits decides, **whatever the status is** (one old program says no with status 200):

1. `error` is an object: `code` and `message` are its `code` and its `message`.
2. `errors` is a list with at least one item: `code` is `CHECK_FIELDS`. `message` is `field: reason` for every item, in order, joined with `; `.
3. `error` is a usable text: that is the message, and there is no code.
4. `ok` is `false`: `code` is `REFUSED` and `message` is its `reason`.

If none fits, or the body is anything else (an HTML page, an empty text, a JSON list), a status from 200 to 299 is no error. Every other status is an error without code and without message.

A **usable** text is a text with something other than spaces in it. Where there is no usable text for `code`, write `HTTP_` and the status, such as `HTTP_502`. Where there is none for `message`, write `no message given`. Do not change a usable text.

`again` is `true` if the status is `429`, `502`, `503` or `504`: then it makes sense to try later.

Good answers often hold `"error": null` or `"errors": []`. That is no error.
