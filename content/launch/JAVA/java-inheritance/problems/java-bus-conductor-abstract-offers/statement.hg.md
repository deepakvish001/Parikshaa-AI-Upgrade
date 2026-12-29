`qty` snack packets (har ek `price` rupees) ke offers ke liye abstract class `Offer` aur teen child classes likho.

`Offer` price rakhta hai, `Offer(int price)`, abstract `String name()` aur `int payable(int qty)`, aur `int saving(int qty)`: saare packets ka daam minus `payable(qty)`.

- `FlatOff(price, off)`, name `flat`: poore order par `off` rupees kam, 0 se neeche nahi.
- `FreePacket(price, n)`, name `free`: har `n` paid packets ke baad agla free, yaani har poore `n + 1` ke group mein ek free.
- `BulkOff(price, min, pct)`, name `bulk`: `qty` kam se kam `min` ho to `total * (100 - pct) / 100` do, neeche round; warna poora daam.

Program sabse kam payable wala offer chunta hai.
