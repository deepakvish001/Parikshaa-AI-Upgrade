Ask a model for a booking request, and send a faulty one back with its errors until it is good or the calls are used up.

A travel desk's program asks the same question again when the request has a fault, and mostly the same fault comes back.

**Write `get_request(model, check, message, max_tries)`.**

- `model.ask(messages)`: one call. `messages` is a list of dicts `{"role": ..., "content": ...}`. It returns the model's reply as a text.
- `check(request)`: takes a dict and returns the list of its errors, such as `"travellers: must be a whole number from 1 to 9"`. The list is empty when the request is good.
- `message`: what the customer wrote.
- `max_tries`: how many calls you may make, the first one included.

1. For the first call send one message: role `user`, content `message`.
2. If the reply is not JSON, or not an object, the errors are `["reply: must be one JSON object"]`, and you do not call `check`. Otherwise ask `check`.
3. With errors, and if you still have a call, send **exactly three** messages:
   - the customer's message as before;
   - role `assistant`: the model's last reply, unchanged;
   - role `user`: the line `Fix these and send the whole JSON again:`, then for each error one line `- ` and the error, in their order.

Leave older answers out, so that the model does not copy from them. It repairs only the fields that your lines name, and some never. If your messages do not have this form, the program stops and says why.

**Return** `{"request": request, "errors": []}` with the dict as soon as there are no errors. When all calls are used up, return `{"request": None, "errors": errors}` with the last errors.
