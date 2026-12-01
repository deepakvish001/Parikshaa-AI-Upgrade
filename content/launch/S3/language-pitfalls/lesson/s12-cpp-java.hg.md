**C++:**

- Signed overflow UB hai. Wrap-around par bharosa mat karo: optimiser us par tika check hata sakta hai.
- `int(1e9) * 2` bas fit hota hai; `* 3` overflow karta hai. Multiply se pehle chauda karo, aur `accumulate` ko `0LL` se shuru karo.
- Khaali `v` par `i < v.size() - 1` toot jaata hai: `v.size() - 1` wrap hokar bahut bada unsigned number banta hai. `i + 1 < (int) v.size()` likho.
- `erase` wale loop me iterator update karo: `it = v.erase(it);`, `map` aur `set` ke liye bhi. `push_back` ke baad purane iterators aur references invalid ho sakte hain.
- `map[]` ka side effect hai: ye missing key insert karta hai. `count` ya `find` se padho.
- `abs(INT_MIN)` UB hai; 2 `char` arrays par `==` addresses milata hai.

**Java:**

- `int` aur `long` tay niyam se wrap around karte hain: debug karna aasaan, par utna hi galat.
- `long l = a * b` me product pehle `int` me overflow hota hai. `(long) a * b` likho.
- `Math.abs(Integer.MIN_VALUE)` negative hai: -2147483648.
- for-each ke andar remove `ConcurrentModificationException` throw karta hai, ya chupchaap ek element chhod deta hai. `it.remove()` ya `removeIf` use karo.
- `Integer`, `String` aur arrays par `==` references milata hai; Integer cache ise -128 se 127 tak chhupa deta hai.
- Positive m ke liye `Math.floorMod` 0 se m - 1 tak ka residue deta hai.

**Dono:** `%` left side ka sign rakhta hai, aur `0.1 + 0.2 == 0.3` false hai.
