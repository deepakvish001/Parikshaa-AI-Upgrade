**Write the class `CashMachine(bank, cash)`**, which leads a customer from the card to the money.

`cash` is what the machine holds at the start. The interface `Bank` is given, and the machine gets one from outside:

- `accepts(card)`: may this card be used?
- `check(card, pin)`: is the pin right?
- `block(card)`: block this card.
- `take(card, amount)`: takes the money from the account and returns true, or returns false if there is too little.

`state()` returns `empty` (no cash inside and no visit), `ready` (cash and no visit), `pin` or `amount`. The other methods return one word. **In a state that is not named here they return `refused`, change nothing and do not call the bank.**

- `fill(amount)`, in `empty` or `ready`: adds cash, returns `ok`.
- `insert(card)`, in `ready`: asks `accepts`. If false, returns `returned`. Otherwise the visit starts in state `pin`; returns `ok`.
- `pin(code)`, in `pin`: asks `check`. Right: state `amount`, returns `ok`. The first and second wrong pin **of this visit** return `wrong`. The third calls `block`, ends the visit and returns `kept`.
- `amount(rupees)`, in `amount`, checks in this order: not a multiple of 100 returns `notes`; more than the cash inside returns `short`; then it calls `take`, and false returns `balance`. After each of these the customer may try again. Otherwise the cash goes down, the visit ends, and it returns `paid`.
- `cancel()`, in `pin` or `amount`: ends the visit, returns `card`.

When a visit ends, the machine is `ready`, or `empty` if no cash is left. Each visit starts with no wrong pins. Call the bank only where it is named here, once each time. Many machines may share one bank.
