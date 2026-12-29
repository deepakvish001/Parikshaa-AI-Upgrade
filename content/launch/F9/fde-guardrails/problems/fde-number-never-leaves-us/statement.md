A health insurance company uses a model that runs at another company. Its data officer says: "No phone, no email, no PAN of a member leaves our house." But the reply must still be useful: "We will call you on 98765 43210."

So your code stands in between. It puts a **tag** in place of each detail, sends the text, and puts the real values back into the reply.

**Write the class `Desk`.** `Desk(model)` serves one chat from its beginning. `reply(text)` gets the member's next message, calls `model.ask(...)` **once**, and returns what the member sees.

`find_personal(text)` is given. It returns the details in a text, in order and never overlapping, as tuples `(start, end, kind)`; `text[start:end]` is the detail and `kind` is `"PHONE"`, `"EMAIL"` or `"PAN"`.

**On the way out**

1. Each detail becomes a tag like `[PHONE_1]`. **The same detail gets the same tag through the whole chat**, however it is written: phones are the same if their last ten digits are equal, emails and PANs if they differ only in capital and small letters.
2. A new detail gets the smallest number from 1 that is free for its kind. A number is taken if a detail of this chat has it, or if the member has **typed** that very tag, in capital or small letters, in this message or an earlier one.

**On the way back**

3. In the model's reply, every detail that `find_personal` finds becomes `[hidden]`. The model has never seen one, so it is made up or belongs to someone else.
4. A tag in the reply is `[`, then `PHONE`, `EMAIL` or `PAN`, `_`, digits and `]`, in capital or small letters. If a detail of this chat has that tag, put the detail back **as the member wrote it the first time**. Any other tag becomes `[hidden]`.
