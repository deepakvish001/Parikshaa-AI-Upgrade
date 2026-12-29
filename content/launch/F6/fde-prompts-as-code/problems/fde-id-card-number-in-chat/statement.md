Replace private numbers in a chat by stand-ins before the text goes to a model, and put them back into its reply.

Families send ID and card numbers into a marriage hall's chat, and all of it went to the model's company. So did the hall's `lowest_price`, and the helper told it to a guest.

**Write the class `Desk`**; one object serves one chat.

- `Desk(may_go)`: the booking fields that the model may see.
- `prompt(booking, message)` **returns the text to send**: for each field in `may_go`, in that order, that the booking has and whose value is not `None`, a line `<field>: <value>`; then the guest's message; all joined by `\n`. Every private number **in this whole text** is replaced by its stand-in.
- `answer(reply)` **returns the reply** with the real numbers back in place of the stand-ins, each as first written in this chat. If it holds a stand-in that you never gave out, return `None`.

Read from left to right. At each place the first of these that fits is a private number:

1. `card`: 16 digits in four groups of 4;
2. `id`: 12 digits in three groups of 4;
3. `phone`: 10 digits in two groups of 5, the first digit `6` to `9`; a `+91` before it belongs to the number.

Between two groups, and after `+91`, there is nothing, one space or one hyphen. With a digit right before or after it, it is no private number.

Stand-ins are `[card 1]`, `[id 1]`, `[phone 1]`, `[phone 2]` and so on: each kind counts from 1, in the order of first appearance in the chat. The same number keeps its stand-in in the **whole chat**, however it is written: `98400 12345`, `9840012345` and `+91-98400-12345` are one phone.
