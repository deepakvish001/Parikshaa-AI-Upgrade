Read an API's answer and turn its error, whatever form it has, into one form.

A stone quarry asks the railway's API for empty wagons. Four old programs behind it each say "no" in their own way, and the clerk sees only "Something went wrong".

**Write `read_error(status, body)`.** `status` is the HTTP status, `body` the text of the answer.

If the body is a JSON **object**, the first of these that fits decides, **whatever the status is**, even 200:

1. `error` is an object: `code` and `message` are its `code` and its `message`.
2. `errors` is a list with at least one item: `code` is `CHECK_FIELDS`. `message` is `field: reason` for every item, in order, joined with `; `.
3. `error` is a usable text: that is the message, and there is no code.
4. `ok` is `false`: `code` is `REFUSED` and `message` is its `reason`.

If none fits, or the body is anything else (an HTML page, an empty text, a JSON list), a status from 200 to 299 is no error. Every other status is an error without code and without message. So `"error": null` and `"errors": []` alone are no error.

A **usable** text has something other than spaces in it. Do not change it. Without one for `code`, write `HTTP_` and the status, such as `HTTP_502`. Without one for `message`, write `no message given`.

**Return `None` if the answer is no error, otherwise a dict** with `code`, `message` and `again`. `again` is `true` if the status is `429`, `502`, `503` or `504`.
