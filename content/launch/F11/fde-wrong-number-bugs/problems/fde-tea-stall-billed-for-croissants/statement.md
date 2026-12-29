A bakery chain also supplies tea stalls, offices and hotels. Each of them has an account for the month, and a bill at the end of it.

**What the customer saw.** "The tea stall at the station got a bill with forty croissants on it. He has never seen a croissant. The hotel ordered them, and the hotel's bill has the tea stall's buns. What each one has **paid** is always right, only the lines are not. We tried it with one test customer, and there it works."

**The class `Accounts` should** work like this. It is made with `welcome`, the lines with which every account starts, such as the deposit for the crates.

- `open(who)` opens an account: the welcome lines and nothing paid.
- `add(who, item, qty, paise)` adds pieces at `paise` each. If the account has a line for this item, its quantity grows; if not, a new line comes at the end.
- `change(who, item, qty)` sets the quantity of a line, a welcome line too. With `qty` 0 the line is taken out. If there is no such line, nothing happens.
- `pay(who, paise)` notes a payment.
- `bill(who)` returns the bill, a dict with `who`, `lines`, `total`, `paid` and `due`, and starts the account again as `open` does.

What is done to one account changes **no other account, no account opened later, and no bill already given out**.

The program runs. **Find what is wrong and repair `Accounts`.**
