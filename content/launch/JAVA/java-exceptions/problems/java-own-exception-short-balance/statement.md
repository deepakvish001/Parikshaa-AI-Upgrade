Write `ShortBalanceException` and `Wallet`, so that a canteen tray of several items is paid **as a whole or not at all**.

`class ShortBalanceException extends Exception`, with `long getShort()` and `int getFirstItem()`.

`class Wallet`, starting with balance 0, has:
- `void add(long x)`: add `x`. If `x` is 0 or less, throw `IllegalArgumentException` and change nothing.
- `void payAll(long[] prices) throws ShortBalanceException`: take the tray total from the balance. If the total is more than the balance, change nothing and throw your exception.
- `long balance()`.

`getShort()` is how much is missing for the **whole tray**. `getFirstItem()` is the number (from 1) of the first item at which the running total becomes more than the balance.
