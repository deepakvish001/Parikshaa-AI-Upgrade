Students of a hostel pay at the canteen with a wallet. A tray holds several items, and it is paid **as a whole or not at all**.

**Write two classes.**

`class ShortBalanceException extends Exception`, with `long getShort()` and `int getFirstItem()`.

`class Wallet`, starting with balance 0, with:

- `void add(long x)` adds `x`. If `x` is 0 or less, it throws `IllegalArgumentException` and changes nothing.
- `void payAll(long[] prices) throws ShortBalanceException` takes the total of the tray from the balance. If the total is more than the balance, it changes nothing and throws your exception.
- `long balance()`.

In the exception, `getShort()` is how much money is missing for the **whole tray**. `getFirstItem()` is the number (from 1) of the first item at which the running total becomes more than the balance.

The program around the classes reads the requests and prints the results.
