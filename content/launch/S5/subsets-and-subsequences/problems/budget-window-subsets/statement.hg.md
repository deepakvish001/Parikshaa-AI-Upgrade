`n` gift lots `0` se `n − 1` numbered hain, har ek ki keemat hai. **Pick** lots ka koi bhi set hai jisme **kam se kam ek lot** ho; same keemat wale do lots bhi alag hain.

**`t` orders me se har ek ke liye print karo kitne non-empty picks ka total `s` aisa hai ki `L ≤ s ≤ R`** (koi na ho to `0`). Khaali pick nahi ginta, chahe `L = 0` ho.

Recursive function `countWindow(prices, i, total, low, high)` likho (Python aur C me: `count_window`). Lots `0` se `i − 1` tay ho chuke hain aur `total` liye hue ka daam hai. Ye lautaata hai ki lots `i` se `n − 1` tay karne ke kitne tareeke window me khatam hote hain: skip ya take, do calls. Is ginti me kuch na lene wala pick bhi hai; uske total ke baare me socho.

Prices `10^9` tak hain, isliye total `2^31` paar kar sakta hai: 64-bit number use karo (C++ aur C me `long long`, Java me `long`).
