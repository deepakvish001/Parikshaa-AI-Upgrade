Ye wo galtiyan hain jo bit problems me sabse zyada marks khaati hain. Har ek ke saath fix hai.

1. **Brackets bhoolna.** C++ me `if (x & 1 == 0)` padha jaata hai `x & (1 == 0)`, jo hamesha 0 hai, to body kabhi nahi chalti. `if ((x & 1) == 0)` likho. `x & mask != 0` aur `a ^ b == c` ke liye bhi yahi.
2. **64-bit value par 32-bit mask.** `long long x` aur i = 40 ke saath `x |= 1 << i` C++ me undefined hai aur Java me bit 8 set karta hai. C++ me `1LL << i` aur Java me `1L << i` likho. `x` ka type madad nahi karta: shift `|=` se pehle hota hai.
3. **Bit ko `== 1` se check karna.** `(x & (1 << i)) == 1` har i ≥ 1 ke liye false hai, kyunki value 2^i hai. `!= 0` use karo, ya `((x >> i) & 1) == 1`.
4. **64-bit value par 32-bit builtin.** `long long` x ke saath `__builtin_popcount(x)` upar ke 32 bits phenk deta hai. 2^40 + 3 ke liye ye 3 ki jagah 2 kehta hai. `__builtin_popcountll`, `__builtin_ctzll` aur `__builtin_clzll` use karo.
5. **0 ka `ctz` ya `clz`.** C++ me undefined; pehle `x != 0` check karo. Java me tumhe 32 ya 64 milta hai, jo phir usse nikala gaya index tod deta hai.
6. **Sabse upar ke bit ke liye `log2`.** x = 2^49 − 1 ke liye C++ aur Java me `(int)log2(x)` 48 nahi, 49 hai, kyunki `double` itne bits nahi rakh sakta. Leading-zero count use karo.
7. **Loop me negative number par `>>`.** `while (x != 0) x >>= 1;` x = −1 ke liye kabhi khatam nahi hota. Java me `>>>` use karo; C++ me unsigned copy ko shift karo.
8. **Java me signed `byte`.** `b >> 4` sign rakhta hai, aur `byte b = (byte) 0xF0` ke liye `b == 0xF0` false hai, kyunki `b` −16 hai aur `0xF0` 240 hai. Compare ya shift se pehle `& 0xFF` se mask karo.
9. **Power-of-two test me x > 0 bhoolna.** `(x & (x - 1)) == 0` 0 ke liye true hai, aur Java me `Integer.MIN_VALUE` ke liye bhi, jisme sirf sign bit set hai. Power of two ko x > 0 chahiye.
10. **Bits 1 se, ya baayen se ginna.** Bit 0 sabse neeche ka bit hai. Story me "3rd bit" ka matlab aksar bit 2 hota hai. Statement padho aur code se pehle index ka rule zor se bolo.

**Galat-fehmiyan.**

- **"`~x` −x hai."** Nahi: `~x` hai −x − 1. `~5` −6 hai, aur `~0` −1 hai.
- **"XOR kisi bhi pattern me alag wala dhoondh leta hai."** Sirf tab jab baaki har value even baar aaye. Har value ki 3 copies ke saath sabka XOR jawab nahi hai.
- **"`>>` 2 se division jaisa hai."** Sirf x ≥ 0 ke liye. −7 >> 1 −4 hai, par −7 / 2 −3 hai.
- **"True aur false ke liye `&` aur `&&` same hain."** 0 aur 1 par wo same jawab dete hain, par `&` hamesha dono sides evaluate karta hai. i = n par `i < n & a[i] > 0` `a[n]` padh leta hai.
- **"Bit trick hamesha tez hai."** Compiler unsigned x ke liye `x % 8` ko pehle hi `x & 7` aur `x * 4` ko `x << 2` bana deta hai. Jo saaf hai wo likho; trick wahan use karo jahan wo idea badalti hai, jaise XOR ya `x & -x` ke saath.
