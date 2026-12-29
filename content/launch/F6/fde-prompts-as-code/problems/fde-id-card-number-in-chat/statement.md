Families send everything into the chat: the bride's ID number, a card number, three phone numbers. All of it went to the model's company with the prompt, together with the whole booking, also the hall's `lowest_price`. A guest then asked the helper, "What is the least you would take?" It told him.

**What the model never sees it cannot tell.** Write the class `Desk`; one object serves one chat.

- `Desk(may_go)`: `may_go` is the list of booking fields that the model may see.
- `prompt(booking, message)` returns the text to send. For each field in `may_go`, in that order, that the booking has and whose value is not `None`, a line `<field>: <value>`; after these lines the guest's message; all joined by `\n`. Then every private number **in this whole text** is replaced by its stand-in.
- `answer(reply)`: the model's reply may hold stand-ins. Return the reply with the real numbers in their place, each as it was first written in this chat. If it holds a stand-in that you never gave out, return `None`: the model made it up.

Read the text from left to right. At each place the first of these that fits is a private number:

1. `card`: 16 digits in four groups of 4;
2. `id`: 12 digits in three groups of 4;
3. `phone`: 10 digits in two groups of 5, the first digit `6` to `9`; `+91` may stand before it, and then it belongs to the number.

Between two groups, and after `+91`, there is nothing, one space or one hyphen. With a digit right before or right after it, it is no private number.

A stand-in is `[card 1]`, `[id 1]`, `[phone 1]`, `[phone 2]` and so on: each kind counts from 1 in the order in which the numbers first appear in the chat. The same number gets the same stand-in in the **whole chat**, even if it is written in another way: `98400 12345`, `9840012345` and `+91-98400-12345` are one phone.
