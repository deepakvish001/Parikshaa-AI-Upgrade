**Write the class `SavingsAccount`**, whose balance can never go below a floor, whatever is asked of it.

`SavingsAccount(opening, floor)` opens an account with `opening` rupees. The floor is the least balance that must stay in it. `opening` is never below `floor`, and `floor` is never below `0`.

- `deposit(amount)` puts money in. An `amount` below `1` is refused.
- `withdraw(amount)` takes money out. It is refused when `amount` is below `1`, or when the balance would go below the floor. A balance exactly at the floor is fine.
- `setFloor(newFloor)` changes the floor. It is refused when `newFloor` is below `0` or above the balance of that moment.
- `balance()` returns the rupees in the account.
- `available()` returns the most rupees that can be withdrawn now.

The first three return `true` when done and `false` when refused. **A refused call changes nothing.**

The program around your class keeps several accounts at once. Each has its own balance and its own floor.

In Python `setFloor` is `set_floor`.
