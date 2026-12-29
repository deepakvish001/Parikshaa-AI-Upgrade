A travel desk uses a model to turn a customer's chat message into a booking request. The prompt says "answer with JSON only", but the replies come with a greeting, inside a code fence, or with a first draft and then a correction. The desk's program gives the whole reply to `json.loads`, and one booking in five is lost.

**Write `find_request(reply)`.** `reply` is the model's whole text. Return the booking request in it as a dict, or `None`.

- Go through the text from left to right. Where a complete JSON object begins, take it whole and go on **after its end**. So an object inside another object is never looked at by itself.
- A `{` where no complete JSON object begins is only text. Go on with the next character.
- An object is a booking request only if it has the key `kind` itself. Leave the others out.
- If there are several booking requests, the **last** one counts: the model has corrected itself.
- If there is none, return `None`.

Curly brackets can also stand in the model's sentences and inside the strings of the JSON.
