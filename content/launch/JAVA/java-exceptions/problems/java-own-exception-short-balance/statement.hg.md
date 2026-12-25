Hostel ke students canteen mein wallet se pay karte hain. Ek tray mein kai items hote hain, aur uska paisa **poora diya jaata hai ya bilkul nahi**.

**Do classes likho.**

`class ShortBalanceException extends Exception`, jisme `long getShort()` aur `int getFirstItem()` hain.

`class Wallet`, jo balance 0 se shuru hota hai, jisme:

- `void add(long x)` `x` jodta hai. Agar `x` 0 ya kam hai to `IllegalArgumentException` throw karta hai aur kuch nahi badalta.
- `void payAll(long[] prices) throws ShortBalanceException` tray ka total balance se ghatata hai. Total balance se zyaada ho to kuch nahi badalta aur tumhara exception throw karta hai.
- `long balance()`.

Exception mein `getShort()` batata hai ki **poori tray** ke liye kitne paise kam hain. `getFirstItem()` us pehle item ka number (1 se) hai jahan running total balance se zyaada ho jaata hai.

Classes ke aas paas ka program requests padhta hai aur results print karta hai.
