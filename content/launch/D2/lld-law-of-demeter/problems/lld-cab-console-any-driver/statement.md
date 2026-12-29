**Clean up `Console` and finish `CardDriver`**, so that the cab office can take a fee from any kind of driver.

Your editor holds the old console. It opens the driver's wallet, takes out the card and moves the money by itself. That worked while every driver paid by card. Now drivers also carry cash, and some drivers have no wallet at all.

The interface `Driver` is given:

- `pay(amount)`: pays the whole amount and returns true, or changes nothing and returns false.
- `left()`: the money the driver still has.

Write:

- `CardDriver(card, cash)`: a driver with `card` rupees on the card and `cash` rupees in notes.
  - `pay(amount)` takes the whole amount from the card if the card has enough. Otherwise it takes the whole amount from the cash if the cash is enough. Otherwise it returns false. **One fee is never split** between the two.
  - `left()` returns card and cash together.
- `Console()`: starts with nothing collected.
  - `collect(driver, amount)` makes the driver pay, with **exactly one call of `pay`**, and returns true if the fee was paid, else false.
  - `collected()` returns the sum of all paid fees.
  - `refused()` returns how many fees were not paid.

The program has its own `FleetDriver`: the fleet owner's account pays, and there is no card. You may change or remove `Wallet` and `Card`.
