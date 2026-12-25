Bus stand ki ek shop ek tarah ka snack packet `price` rupaye mein bechti hai. Conductor, jo roz ka grahak hai, `qty` packets ke order par teen mein se **ek** offer le sakta hai.

**Ek abstract class `Offer` aur teen child classes likho.** `Offer` price rakhta hai, constructor `Offer(int price)` hai, `String name()` aur `int payable(int qty)` abstract declare karta hai, aur `int saving(int qty)` deta hai: saare packets ka daam minus `payable(qty)`.

- `FlatOff(price, off)`, naam `flat`: poore order par `off` rupaye kam, aur rakam 0 se neeche kabhi nahi.
- `FreePacket(price, n)`, naam `free`: har `n` paid packets ke baad agla free, yaani `n + 1` ke har poore group mein ek free.
- `BulkOff(price, min, pct)`, naam `bulk`: `qty` kam se kam `min` ho to `pct` percent kam; `total * (100 - pct) / 100` do, neeche round. Warna poora daam.

Program sabse kam payable wala offer chunta hai.
