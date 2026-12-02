- **Binary**: bit i ki value 2^i hai, aur **bits 0 se gine jaate hain**, sabse neeche wala daayen. Bit i `(x >> i) & 1` se padho.
- **Two's complement**: upar ke bit ki value −2^(w − 1) hai. −x = `~x + 1`, `~x` = −x − 1, −1 sab 1s hai, aur sabse chhoti value apna negative khud hai.
- **6 operators**: `&` rakhta hai, `|` on karta hai, `^` flip karta hai, `~` sab flip karta hai, `<<` 2^k se guna karta hai, `>>` 2^k se bhaag deta hai neeche round karke. **Brackets hamesha**: `&`, `|`, `^` `==` se kamzor bandhte hain.
- **1 bit**: check `(x >> i) & 1`, set `x | (1 << i)`, clear `x & ~(1 << i)`, toggle `x ^ (1 << i)`. Set aur clear dohraana safe hai.
- **XOR**: `a ^ 0` = a, `a ^ a` = 0, order maayne nahi rakhta, to pairs cancel hote hain. Ye bina carry ka jod hai. Ye 3 tak nahi gin sakta.
- **2 tricks**: `x & (x - 1)` sabse neeche ka set bit clear karta hai (power of two: x > 0 aur result 0; ginti wala loop popcount baar chalta hai). `x & -x` sabse neeche ka set bit value ki tarah hai.
- **Library**: C++ `__builtin_popcountll`, `__builtin_ctzll`, `63 - __builtin_clzll(x)` (0 par kabhi nahi); Java `Long.bitCount`, `Long.numberOfTrailingZeros`, `63 - Long.numberOfLeadingZeros(x)`. `log2` nahi.
- **Shift ke jaal**: `1 << 31` aur `1 << 40` galat hain; C++ me `1LL << 40` aur Java me `1L << 40` likho. `>>` sign copy karta hai; Java `>>>` aur C++ unsigned 0s laate hain. Count 0 se width − 1 tak hona chahiye. `byte` aur `short` apne sign ke saath `int` bante hain: `0xFF` ya `0xFFFF` se mask karo.
- **Naya bit code check karo** dheeme, seedhe version se, jaise hal kiye udaharan 1, 2 aur 4 karte hain.

Neeche ka revision card yahi facts 1 jagah rakhta hai. Phir hands-on task try karo: exam seats ki ek row, 1 shift, 1 AND aur trailing-zero count se check ki hui.
