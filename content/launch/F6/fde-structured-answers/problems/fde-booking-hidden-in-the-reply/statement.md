Find the booking request, a JSON object, inside a model's reply.

A travel desk asks its model for JSON only. The replies still come with a greeting, a code fence, or a first draft and then a correction. The desk's `json.loads` on the whole reply loses one booking in five.

**Write `find_request(reply)`.** `reply` is the model's whole text.

1. Go through the text from left to right. Where a complete JSON object begins, take it whole and go on **after its end**. So an object inside another object is never looked at by itself.
2. A `{` where no complete JSON object begins is only text. Go on with the next character.
3. An object is a booking request only if it has the key `kind` itself. Leave the others out.
4. If there are several booking requests, the **last** one counts.

Curly brackets can also stand in the model's sentences and inside the strings of the JSON.

**Return the booking request as a dict**, or `None` if there is none.
