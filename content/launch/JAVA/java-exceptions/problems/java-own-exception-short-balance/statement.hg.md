`ShortBalanceException` aur `Wallet` likho, taaki canteen ki kai items wali tray **poori ya bilkul na** pay ho.

`class ShortBalanceException extends Exception`, `long getShort()` aur `int getFirstItem()` ke saath.

`class Wallet`, balance 0 se shuru:
- `void add(long x)`: `x` jodo. `x` 0 ya kam ho to `IllegalArgumentException` throw karo aur kuch mat badlo.
- `void payAll(long[] prices) throws ShortBalanceException`: tray total balance se ghatao. Total balance se zyada ho to kuch mat badlo aur apni exception throw karo.
- `long balance()`.

`getShort()` **poori tray** ke liye kitne paise kam hain. `getFirstItem()` pehle us item ka number (1 se) jahan running total balance se zyada ho jaata hai.
