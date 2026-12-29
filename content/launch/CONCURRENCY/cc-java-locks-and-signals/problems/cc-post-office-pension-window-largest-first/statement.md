**Write the class `Window`** with `Window(int cash, Ledger ledger)`, using `synchronized`, `wait` and `notifyAll` on the window itself. The drawer starts with `c` rupees, each customer thread waits until its amount can be paid, and a van brings more cash now and then.

- `void withdraw(int id, int amount) throws InterruptedException` waits until customer `id` may be paid, takes `amount` from the drawer and calls `ledger.paid(id)`, all while holding the window.
- `void deposit(int x)` adds `x` to the drawer.

**Who is paid:** among the waiting customers whose amount is not more than the cash, the one with the **largest amount**. On a tie, the one who arrived first. This repeats while someone can be paid. A customer with a smaller amount may pass one who must still wait. Ids grow in the order of arrival.

The program around the class is written for you. Between requests it may wake every sleeping thread for no reason, which Java allows.
