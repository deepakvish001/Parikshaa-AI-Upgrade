Ek farm mein kai paani ke tanks hain. Har tank ke apne teen controls hain, aur **bahar se koi uska water level nahi chhoo sakta**, sirf inhi ke zariye.

**`make_tank(capacity, level)` likho.** Ye ek naye tank ke liye teen functions ka tuple `(pour, draw, read)` return karta hai, jisme abhi `level` litre hai aur zyada se zyada `capacity`.

- `pour(x)` `x` litre daalta hai. Jo nahi samata wo gir jaata hai. Gira hua litre return karta hai.
- `draw(x)` `x` litre nikalta hai, ya paani kam ho to poora. Nikala hua litre return karta hai.
- `read()` tank mein abhi kitne litre hain, ye return karta hai.

Ek tank ke teeno functions ek hi level share karte hain. Alag tanks ek doosre par kabhi asar nahi karte, capacity barabar ho tab bhi. Tumhare function ke aas paas ka program likha hua hai. Tank copy karne ke liye wo us tank ki capacity aur `read()` ke saath `make_tank` call karta hai.
