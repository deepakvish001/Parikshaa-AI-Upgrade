When the model's booking request has a fault, the travel desk's program simply asks the same question again. Mostly the same fault comes back. A person would do it better: show the model its answer and say what is wrong with it.

**Write `get_request(model, check, message, max_tries)`.** You are given:

- `model.ask(messages)`: one call. `messages` is a list of dicts `{"role": ..., "content": ...}`. It returns the model's reply as a text.
- `check(request)`: takes a dict and returns the list of its errors, such as `"travellers: must be a whole number from 1 to 9"`. The list is empty when the request is good.
- `message`: what the customer wrote. `max_tries`: how many calls you may make, the first one included.

Work like this:

1. For the first call send one message: role `user`, content `message`.
2. If the reply is not JSON, or it is JSON but not an object, the list of errors is `["reply: must be one JSON object"]`. Do not call `check` then: it can only read a dict. Otherwise ask `check`.
3. Without errors, return `{"request": request, "errors": []}` with the dict.
4. With errors, and if you still have a call, send **exactly three** messages: the customer's message as before; role `assistant` with the model's last reply, unchanged; and role `user` with this text: the line `Fix these and send the whole JSON again:`, then for each error one line `- ` and the error, in their order. Older answers are left out, so that the model does not copy from them.
5. When all calls are used up, return `{"request": None, "errors": errors}` with the last errors.

The model repairs only the fields that your lines name. Sometimes it needs more than one attempt, and some fields it never gets right. If your messages do not have this form, the program stops and says why.
