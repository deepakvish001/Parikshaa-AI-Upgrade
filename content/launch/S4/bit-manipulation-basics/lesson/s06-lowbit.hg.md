2 chhote expressions bit problems ka zyada tar kaam karte hain. Dono 1 fact par tike hain: 1 ghataana, ya negative banana, number ka sirf neeche wala hissa badalta hai.

**`x - 1` sabse neeche ka set bit aur uske neeche ka har bit flip karta hai.** x = 40 = `101000` lo. Sabse neeche ka set bit bit 3 hai. x − 1 = 39 = `100111`: bit 3 0 ban gaya, aur bits 0 se 2 1 ban gaye. Bit 3 ke upar ke bits nahi badle. To:

- **`x & (x - 1)` sabse neeche ka set bit clear karta hai.** `40 & 39` = `100000` = 32.
- **x theek tab power of two hai jab x > 0 aur `(x & (x - 1)) == 0`.** Power of two me 1 set bit hota hai, aur use clear karne par 0 bachta hai. x > 0 bhi test karo: `0 & -1` bhi 0 hai, aur 0 power of two nahi hai.
- **Set bits ginna.** Jab tak x 0 na ho, `x &= x - 1` dohraao, aur steps gino. Ye popcount(x) steps leta hai, 64 nahi. Section 9 ka dry run theek yahi karta hai.

**`-x` hai `~x + 1`: ye sabse neeche ka set bit rakhta hai aur uske upar ka har bit flip karta hai.** 8 bits me 40 ke liye `~40` hai `11010111`, aur 1 jodne par `11011000` milta hai. Bit 3, sabse neeche ka set bit, x aur −x dono me 1 hai, uske neeche ke bits dono me 0 hain, aur uske upar ka har bit ulta hai. To:

- **`x & -x` sabse neeche ka set bit hai, value ki tarah.** `40 & -40` = 8. Fenwick trees ise `i & -i` ki tarah use karte hain.
- `x ^ (x & -x)` wahi hai jo `x & (x - 1)`: dono sabse neeche ka set bit hatate hain.

**Popcount, sabse neeche ka index, sabse upar ka index.** Tum hamesha bits par loop chala sakte ho, par dono languages me tez built-in functions hain, aksar har ek 1 machine instruction.

| sawaal | C++ (GCC aur Clang), 32-bit aur 64-bit | Java, `int` aur `long` |
|---|---|---|
| kitne bits 1 hain | `__builtin_popcount(x)`, `__builtin_popcountll(x)` | `Integer.bitCount(x)`, `Long.bitCount(x)` |
| sabse neeche ke 1 ka index (trailing zeros) | `__builtin_ctz(x)`, `__builtin_ctzll(x)` | `Integer.numberOfTrailingZeros(x)`, `Long.numberOfTrailingZeros(x)` |
| sabse upar ke 1 ke upar zeros (leading zeros) | `__builtin_clz(x)`, `__builtin_clzll(x)` | `Integer.numberOfLeadingZeros(x)`, `Long.numberOfLeadingZeros(x)` |
| sabse upar ke 1 ka index | `31 - __builtin_clz(x)`, `63 - __builtin_clzll(x)` | `31 - Integer.numberOfLeadingZeros(x)`, `63 - Long.numberOfLeadingZeros(x)` |
| sabse neeche ka 1 value ki tarah | `x & -x` | `x & -x`, ya `Long.lowestOneBit(x)` |

Table ke saath 3 warnings hain.

1. **C++ builtins `ctz` aur `clz` 0 ke liye undefined hain.** Pehle `x != 0` test karo. Java 0 ke liye 32 ya 64 lautata hai, jo defined hai, par phir bhi bit index nahi hai.
2. **Width match karo.** `__builtin_popcount` ek `unsigned int` leta hai. Use diya gaya `long long` apne upar ke 32 bits kho deta hai, bina kisi error ke. 64-bit values ke liye `ll` wale forms use karo.
3. **C++20 me `std::popcount`, `std::countr_zero` aur `std::bit_width` hain** `<bit>` me, par sirf unsigned types ke liye. Builtins har contest compiler me chalte hain, isliye ye course unhe use karta hai.

**Sabse upar ke bit ke liye `log2` mat use karo.** `(int)log2(x)` ek `double` se hokar jaata hai, jo sirf 53 bits rakhta hai. x = 2^49 − 1 = 562949953421311 ke liye C++ aur Java dono 48 ki jagah 49 dete hain, kyunki `double` round hokar theek 49.0 ban jaata hai. `63 - __builtin_clzll(x)` aur `63 - Long.numberOfLeadingZeros(x)` exact hain.

Hal kiya udaharan 4 9 numbers ke bits 3 tareekon se ginta hai: saare 64 bits par loop, `x & (x - 1)` wala loop aur builtin. Ye `x & -x` uske index ke saath, sabse upar ke set bit ka index, aur power-of-two test print karta hai. 0 ki apni line hai, kyunki builtins ko wo dikhna nahi chahiye. 10^18 dekho: usme 24 set bits hain, sabse neeche wala bit 18 par (kyunki 10^18 = 2^18 × 5^18) aur sabse upar wala bit 59 par.
