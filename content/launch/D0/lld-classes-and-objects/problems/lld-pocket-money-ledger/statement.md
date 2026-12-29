**Write the class `Ledger`**: the notebook in which a child writes down pocket money.

- `Ledger(owner)`: a new notebook of the child `owner`, with 0 rupees and no lines.
- `owner()`: the name given.
- `earn(amount, note)`: `amount` rupees come in.
- `spend(amount, note)`: `amount` rupees go out. Returns `true`. When the balance is less than `amount`, returns `false` and nothing changes; no line is written.
- `sendTo(other, amount)`: gives money to another `Ledger`. Returns `true`. When the balance is less than `amount`, or `other` is **this very ledger**, returns `false` and nothing changes.
- `balance()`: the rupees left.
- `history()`: the lines, oldest first, as **a new list** of texts.

Every line is `+amount note balance` or `-amount note balance`, with the balance after it: `+50 gift 50`. For `sendTo` the sender writes the note `to_` and the owner of the other ledger, the receiver `from_` and the owner of the sender.

The program clears every list it gets from `history()`. Your ledger must not notice that.

A child may own several notebooks. **Two ledgers are never equal**, even with the same owner and the same lines, so write no equality of your own. The program sticks labels on ledgers with a map whose keys are the ledger objects.

In Python the method is `send_to`.
