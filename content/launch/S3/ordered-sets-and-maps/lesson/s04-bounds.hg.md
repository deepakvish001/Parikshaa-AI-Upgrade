Ordered container chunne ki asli wajah yahi calls hain. Ek value x ke liye:

| Tumhe chahiye | C++ `set` | Java `TreeSet` | Agar koi nahi |
|---|---|---|---|
| x se ≥ sabse chhoti value | `s.lower_bound(x)` | `s.ceiling(x)` | C++ `end()`, Java `null` |
| x se > sabse chhoti value | `s.upper_bound(x)` | `s.higher(x)` | wahi |
| x se ≤ sabse badi value | `prev(s.upper_bound(x))` | `s.floor(x)` | C++: bound `begin()` hai |
| x se < sabse badi value | `prev(s.lower_bound(x))` | `s.lower(x)` | wahi |

Har row O(log n) hai. C++ me sirf upar dekhne wale 2 calls hain; neeche wale jawab unse 1 step peeche hain, jo tabhi jaayaz hai jab iterator `begin()` na ho. Java chaaron 4 ke naam deta hai, aur `TreeMap` `Key` ya `Entry` jodta hai: `ceilingKey`, `floorEntry` waghairah. C++ `map` wahi bounds use karta hai, aur `it->first`, `it->second` key aur value dete hain.

**Hal kiya udaharan 2: x ki 4 values ke liye 4 sawaal, phir grade bands.** {10, 20, 30, 40} me x = 20 maujood hai, to ≥ aur ≤ 20 dete hain, > 30 aur < 10. x = 5 ke neeche kuch nahi aur x = 45 ke upar kuch nahi, to wo NONE chhapte hain. Phir har band ke sabse kam score se grade tak ka map: "score se ≤ sabse badi key" band dhoondhti hai, to 79 60 wale band me girta hai.

> **Note:** C++ me member `s.lower_bound(x)` bulao. Free `std::lower_bound(s.begin(), s.end(), x)` wahi jawab deta hai par set par O(n) hai: ye O(log n) comparisons karta hai, par set ka iterator ek baar me 1 step chalta hai, to beech tak pahunchne me n/2 steps lagte hain.
