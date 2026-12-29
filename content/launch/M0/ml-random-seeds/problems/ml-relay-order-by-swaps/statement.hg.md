Shirt numbers ki line ko swaps se shuffle karo, **aakhri jagah pehle** pakki karte hue.

`n` runners jagah 0 se `n - 1` par khade hain. $i = n-1$, phir $n-2$, aur aise 1 tak:

1. List se agla number $u$ lo. Wo 0 ya zyada aur 1 se kam hai.
2. 0 se 1 tak ki doori ko $i+1$ barabar hisson me baanto, 0 se $i$ tak numbered: har abhi tak na pakki jagah ka ek. $j$ wo hissa hai jisme $u$ hai. Theek border wala $u$ us hisse ka hai jo wahan se shuru hota hai.
3. Jagah $i$ aur $j$ ke runners swap karo ($j = i$ ho to koi nahi hilta). Ab jagah $i$ hamesha ke liye pakki hai.

**`relay_order(shirts, u)` likho.** `shirts` poore numbers ka 1-D array hai, shuru ki line. `u` `n - 1` random numbers ka 1-D float array hai: pehla jagah `n - 1` ke liye, aakhri jagah 1 ke liye.

**Final order me shirt numbers wala naya array return karo.**

- `shirts` ya `u` ko mat badalna; program check karta hai ki `shirts` nahi badla.
- Ek hi runner ho to `u` khaali hai aur line waisi hi rehti hai.

Aas paas ka program cases padhta hai aur results print karta hai.
