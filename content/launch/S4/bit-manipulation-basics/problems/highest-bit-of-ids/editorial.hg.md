## Samasya

**Har ID `x` (jahan `0 ≤ x < 2^63`) ke liye uske sabse upar ke set bit ka index aur `x` ko chahiye bits ki ginti print karo (bits 0 se gine jaate hain, yaani sabse neeche wale bit se). `x = 0` me koi set bit nahi aur use 0 bits chahiye, to `-1 0` print karo.**

```
Input:
4
13
1
0
64

Output:
3 4
0 1
-1 0
6 7
```

`13` binary me `1101` hai. Iska sabse upar ka 1 bit 3 par hai, aur ise likhne me 4 bits lagte hain. To hum `3 4` print karte hain. `1` hai `1`: top bit 0, 1 bit. `0` me koi 1 hai hi nahi: `-1 0`. `64` hai `1000000`: top bit 6, 7 bits.

## Samasya samjho

Turant code par mat koodo. Pehle 2 numbers aur unka rishta pakka karte hain, kyunki 0 ka niyam hi wo jagah hai jahan zyaadatar programs phisalte hain.

Clerk har ID ko bits ke ek field me rakhta hai. Field ID ko rakhne layak chaudi honi chahiye, usse zyada nahi. `x` ki **width** `w`, `x` ke binary ankon ki ginti hai, bina leading zeros ke. **Sabse upar ka set bit** `h` sabse left wale 1 ki jagah hai, **right sire par 0 se** gini hui.

Har `x ≥ 1` ke liye ye bandhe hue hain: sabse left ka 1 wo aakhri ank hai jo tum likhte ho, to **`w = h + 1`**. `13 = 1101` me bits 0, 1, 2 aur 3 par ank hain; top 1 jagah 3 par hai, aur 4 ank hain.

Aur `x = 0`? Statement ise define karta hai: **koi set bit nahi**, to `h = -1`, aur ID ko **0 bits** chahiye. Dhyaan do ki `w = h + 1` ab bhi sahi hai: `-1 + 1 = 0`. Ye kismat nahi; isi wajah se statement ne -1 chuna.

Ise kehne ka ek aur tareeka, jo tum aksar use karoge: `w` wo sabse chhota number hai jiske liye **`x < 2^w`**. `13` ke liye `2^3 = 8 ≤ 13 < 16 = 2^4`, to `w = 4`. `0` ke liye `0 < 2^0 = 1`, to `w = 0`. `64 = 2^6` ke liye `64 < 2^7`, to `w = 7`, 6 nahi. **Power of two ko apne exponent se 1 bit zyada chahiye.** Yahin floating-point tricks galat hoti hain.

Ab wo details jo code tay karti hain:

- **`x` 0 ho sakta hai.** Hume `-1 0` print karna hai, `0 1` nahi.
- **`x` itna bada ho sakta hai: `2^63 - 1`.** Iske liye 64-bit type chahiye: C++ me `long long`, Java me `long`. Iska jawab `62 63` hai.
- **Width zyada se zyada 63 hai,** aur index zyada se zyada 62.
- **Har ID ki ek line,** input ke kram me.

Hal ka dhaancha, hal jaanne se pehle:

```
read q -> for each x: find the leftmost 1 (or none) -> print its index h and the width h + 1
```

> **Note:** Jab problem 0 ke liye special output define kare, to jaancho ki kya koi general formula use pehle se deta hai. Yahan `h = -1` ke saath `w = h + 1` se 0 milta hai, to ek formula har `x` ko dhak leta hai, aur code me special case chhota sa reh jaata hai.

### Input ke sawaal

- Kitni IDs? **1 se 2 · 10^4 tak.**
- `x` kitna chhota ho sakta hai? **0.**
- Kitna bada? **`2^63 - 1`,** yaani `9223372036854775807`.
- Kya har ID power of two hai? **Nahi.** Range ki koi bhi value aa sakti hai.

### Output ke sawaal

- 0 ke liye kya print hota hai? **`-1 0`.**
- Kya doosra number hamesha pehle se 1 zyada hai? **Haan,** har `x` ke liye, 0 samet.
- Kya jawab unique hai? **Haan.**

Sawaal chhote hain, par har ek code badalta hai: 64-bit type, 0 wala case, aur powers of two par off-by-one.

Ab task samajh aa gaya. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain.

**Example 1:** `13, 1, 0, 64` → `3 4`, `0 1`, `-1 0`, `6 7`.

**Kyun ye example?** Isme ek aam number hai, sabse chhoti non-zero ID, special ID 0, aur ek power of two. Har ek alag soch jaanchta hai: normal case, neeche ka kinaara, 0 ki definition, aur "exponent se 1 bit zyada" wala niyam.

**Example 2:** `9223372036854775807, 4294967296, 4294967295` → `62 63`, `32 33`, `31 32`.

**Kyun ye example?** Ye 32-bit code tod dete hain. `2^63 - 1` sabse badi ID hai, 63 ones. `2^32` pehli value hai jisme bit 31 ke upar 1 hai, aur `2^32 - 1` sabse badi value hai jo 32 bits me aati hai. Ye 32-bit seema ke dono taraf baithe hain.

**Example 3:** `1125899906842623, 1125899906842624, 1000` → `49 50`, `50 51`, `9 10`.

**Kyun ye example?** `2^50 - 1` aur `2^50` padosi hain jinki widths alag hain. Floating-point `log2` inhe theek se alag nahi kar paata, jaise hum dekhenge. `1000` ek saada number hai: `512 ≤ 1000 < 1024`, to iska top bit 9 hai.

Chalo `13` par bit 0 se shuru karke dheeme tareeke se width nikaalte hain. Hum `x` ko tab tak right shift karte hain jab tak wo 0 na ho, aur shifts ginte hain.

- `13 >> 0 = 13`, 0 nahi. Width kam se kam 1.
- `13 >> 1 = 6`, 0 nahi. Width kam se kam 2.
- `13 >> 2 = 3`, 0 nahi. Width kam se kam 3.
- `13 >> 3 = 1`, 0 nahi. Width kam se kam 4.
- `13 >> 4 = 0`. Ruko. Width 4 hai, aur top bit `4 - 1 = 3`.

`x = 0` ke liye pehla hi test, `0 >> 0 = 0`, turant rok deta hai: width 0, top bit -1. Loop bina kisi special case ke 0 sahi nikaalta hai.

Observations:

- **Width un right shifts ki ginti hai jo `x` ko 0 bana dete hain.**
- **Top bit width se 1 kam hai,** har `x` ke liye, 0 samet.
- **Power of two `2^k` ki width `k + 1` hai.** Uska 1 bit `k` par hai.
- **`2^k - 1` ki width `k` hai:** ye `k` ones hai.

### Brute force

Seedha tareeka wahi shift loop hai.

```
for each x:
    w = 0
    while (x >> w) > 0:
        w = w + 1
    print w - 1, w
```

Ye saaf taur par sahi hai: `(x >> w) > 0` ka matlab hai ki bit `w` ya upar abhi bhi ek 1 hai. Loop pehle us `w` par rukta hai jahan kuch nahi bacha, aur wahi width hai.

Ye kitna dheema hai? Har ID me zyada se zyada 63 chakkar, to zyada se zyada `2 · 10^4 · 63`, lagbhag 1.3 · 10^6 kadam. **Yahan ye kaafi tez hai**, aur yahi hamara `brute.py` hai. C++ aur Java me 64-bit `x` use karo; tab `x >> w` 64-bit shift hai aur 62 tak har `w` ke liye safe hai. (Agar iski jagah tum `1 << w` banakar compare karo, to wo C++ me `1LL << w` aur Java me `1L << w` hona chahiye, kyunki `1 << w` 32-bit `int` shift hai, C++ me 32 se aage undefined aur Java me modulo 32.)

Phir bhi ek 1 kadam ka jawab hai, aur wo jaanne layak hai, kyunki "isko kitne bits chahiye" har jagah aata hai: bitmask ka size, segment tree ki gehraai, binary lifting ke levels, bits par greedy me kis bit se shuru karna.

> **Note:** `x ≥ 1` ke liye "`x` ko kitne bits chahiye" aur "`floor(log2(x))` kya hai" ek hi sawaal hain. Jab bhi floating-point `log` bulaane wale ho, poochho ki kya koi integer bit operation ise exact jawab deta hai.

### Optimal

Hardware ek 64-bit word ke **leading zeros** 1 instruction me gin sakta hai: top 1 ke upar ke zeros. Agar 64-bit word me `z` leading zeros hain, to uska top 1 bit `63 - z` par hai, aur uski width `64 - z` hai.

- C++: `x ≠ 0` ke liye `__builtin_clzll(x)`. Ye **0 ke liye undefined** hai, to 0 pehle sambhaalo.
- Java: `Long.numberOfLeadingZeros(x)`. Ye **0 ke liye defined** hai: 64 lautata hai, to `64 - 64 = 0`, sahi width. Koi special case nahi chahiye.
- Python: `x.bit_length()`, jo theek width hai, aur `x = 0` ke liye 0.

Chalo examples par jaanchte hain, 64-bit words me soch kar.

- `13`: 60 zeros, phir `1101`. `z = 60`, width `64 - 60 = 4`, top bit 3. Sahi.
- `64`: 57 zeros, phir `1000000`. `z = 57`, width 7, top bit 6. Sahi.
- `2^63 - 1`: sirf bit 63 ki value 0 hai. `z = 1`, width 63, top bit 62. Sahi.
- `0`: Java `z = 64` deta hai, width 0, top bit -1. C++ me undefined hota, to hum seedha `-1 0` print karte hain.

**Ye sahi kyun hai?** 64-bit word me bits `63, 62, ..., 64 - z` 0 hain aur bit `63 - z` 1 hai. To `x < 2^(64 - z)` aur `x ≥ 2^(63 - z)`. Yahi width `64 - z` ki definition hai.

Kisi bhi formula par bharosa karne se pehle ek chhoti table achchhi jaanch hai. 0 se 9 tak ki values ke liye ise haath se bharo:

```
x   binary   w    h
0   0        0    -1
1   1        1     0
2   10       2     1
3   11       2     1
4   100      3     2
5   101      3     2
6   110      3     2
7   111      3     2
8   1000     4     3
9   1001     4     3
```

Width theek powers of two, 1, 2, 4 aur 8, par 1 se uchhalti hai, aur unke beech same rehti hai. To **`2^k` se `2^(k+1) - 1` tak ki saari values ki width `k + 1` hai.** Aisi `2^k` values hain. Isi wajah se khatarnaak inputs har block ke 2 sire hain: `2^k` (nayi width wali pehli value) aur `2^k - 1` (purani width wali aakhri value). Is problem ka har test plan kai blocks ke dono sire chhoona chahiye, aur hamara chhoota hai.

Statement `2^63 - 1` par kyun rukta hai? Kyunki signed 64-bit integer ka bit 63 **sign bit** hai. Negative `long long` me bit 63 set hota hai, to uske leading zeros 0 hain aur formula kahega "width 64". Bit pattern ke baare me ye sach hai, par clerk ID ke size se ye matlab nahi rakhta. `x` ko `2^63` se neeche rakhne se har input non-negative rehta hai, aur har 64-bit formula imaandaar.

Ab lalchaane wale galat raaste.

Pehla hai **32-bit builtin**. `__builtin_clz` (bina `ll`) ek `unsigned int` leta hai. `long long` ke saath C++ `x` ko uske neeche ke 32 bits tak kaat deta hai. Learner `32 - __builtin_clz(x)` likhta hai, jo 32-bit values ke liye sahi formula hai. Ye Example 1 paas kar leta hai. **Lekin ye galat jawab deta hai!** `x = 2^32` ke liye neeche ke 32 bits sab 0 hain, aur `__builtin_clz(0)` undefined behaviour hai. `x = 2^33 + 5` ke liye ye sirf `5` dekhta hai aur `2 3` print karta hai. 64-bit values ke liye **`__builtin_clzll`** aur `64 - ...` use karo. Yahi baat `ctz`/`ctzll` aur `popcount`/`popcountll` par lagti hai.

Doosra hai **floating-point logarithm**. Ye maths jaisa lagta hai: `x` ka top bit `floor(log2(x))` hai. To learner Java me `(int) (Math.log(x) / Math.log(2))` likhta hai, ya Python me `int(math.log2(x))`. Chhote numbers par ye chalta hai. **Lekin ye galat jawab deta hai!** `double` me 53 bits ki precision hai. `x = 2^50 - 1` ke liye asli `log2(x)` hai `50 - 1.28 · 10^-15`, 50 ke theek neeche, aur ratio ka sabse paas wala `double` theek 50.0 hai. Program `49 50` ki jagah `50 51` print karta hai. `x = 2^63 - 1` to `double` me aata bhi nahi: wo `2^63` ban jaata hai, aur jawab 1 zyada aata hai. **Seekh: bits ke exact integer sawaal ke liye kabhi floating-point `log` use mat karo.** Integers ke paas exact auzaar hain.

Teesra hai **0 wala case**. Python me width ke liye `len(bin(x)) - 2` mashhoor tareeka hai, kyunki `bin(13)` hai `"0b1101"`. Par `bin(0)` hai `"0b0"`, to ye width 1 deta hai aur ID 0 ke liye `0 1` print karta hai. C me `do { w++; } while (x >>= 1);` loop me yahi bug hai: ye 0 ke liye bhi ek baar chalta hai. Statement `-1 0` kehta hai; kisi formula par bharosa karne se pehle 0 ko akele test karo.

Ek aur off-by-one dhyaan me rakho: `2^k` ki width `k + 1` hai, `k` nahi. Agar tum kabhi "sabse chhota `w` jiske liye `2^w ≥ x`" likho, to `x = 2^k` ke liye `k` milta hai, jo alag sawaal hai (0 se `x - 1` tak ginne ko kitne bits). Yahan sawaal `x < 2^w` hai, strict.

**C++: 64 bits me leading-zero ginti se width.**

```cpp
long long x;
cin >> x;
// clzll(0) is undefined, so 0 needs its own branch: 0 bits, no top bit.
int w = x == 0 ? 0 : 64 - __builtin_clzll((unsigned long long)x);
int h = w - 1;
cout << h << " " << w << "\n";
// To build 2^h yourself, write 1LL << h, never 1 << h.
```

**Java: `Long.numberOfLeadingZeros` 0 ke liye 64 deta hai, to koi branch nahi.**

```java
long x = in.nextLong();
int w = 64 - Long.numberOfLeadingZeros(x);   // 0 for x = 0
int h = w - 1;                               // -1 for x = 0
out.append(h).append(' ').append(w).append('\n');
// To build 2^h yourself, write 1L << h, never 1 << h.
```

Java me `Long.highestOneBit(x)` bhi hai, jo khud value `2^h` lautata hai (aur 0 ke liye 0). Jab tumhe index nahi, power chahiye, tab ye kaam aata hai.

## Code likho

Agar leading-zero ki tasveer saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya `x` 64-bit type me padha gaya?
- Kya builtin 64-bit wala hai (`clzll`, `Long.numberOfLeadingZeros`)?
- Kya width `64 - z` hai, aur top bit `63 - z`?
- Kya `x = 0` par `-1 0` print hota hai, aur C++ me `clzll` kabhi 0 par nahi bulaaya jaata?
- Kya kahin koi `double` nahi hai?

[[code-tabs]]

Saare 5 programs 1 bit operation se width nikaalte hain aur `width - 1` aur `width` print karte hain. C++ aur C 0 par branch karte hain kyunki `__builtin_clzll(0)` undefined hai; Java ko branch nahi chahiye. Python `bit_length` use karta hai. JavaScript numbers sirf 2^53 tak exact hain, isliye JavaScript program BigInt use karta hai aur binary text ki lambaai naapta hai, 0 ko alag sambhaal kar kyunki `"0"` ki lambaai 1 hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur har ID ki width aur top bit dekhte hain.

[[visual:highest-bit-dry-run]]

`13 = 1101` ko 4 bits chahiye, top bit 3. `1` ko 1 bit, top bit 0. `0` ko 0 bits, aur uska top bit -1 hai. `64 = 1000000` ko 7 bits, top bit 6.

**Time complexity:** har ID O(1), kul O(q): har ek me 1 leading-zero instruction. Brute-force shift loop har ID O(63) hai, yahan wo bhi theek hai.

**Space complexity:** output text ke alawa O(1).

Dilchasp observations:

- **Width `= 64 - clz`, top bit `= 63 - clz`,** 64-bit word me.
- **Niyam `w = h + 1` 0 ko bhi dhakta hai,** `h = -1` ke saath.
- **Power of two `2^k` ko `k + 1` bits chahiye;** `2^k - 1` ko `k`.
- **Floating-point `log2` exact nahi hai.** Bade `k` par `2^k - 1` ke paas ye upar round hota hai.
- **Builtins 0 par alag hain.** `__builtin_clzll(0)` undefined hai; `Long.numberOfLeadingZeros(0)` 64 hai.

Humne kaise test kiya:

- Brute force ne, 0 tak shift karke, har chhota test jaancha.
- `2^32` aur upar ki IDs 64-bit value par `__builtin_clz` pakadti hain.
- All-1s IDs `2^k - 1`, `k` 48 se 63 tak, floating-point logarithm pakadti hain.
- ID 0, akele aur doosron ke saath, `len(bin(x)) - 2` aur do-while loops pakadti hai.
- Powers of two aur unke padosi `2^k ± 1, ± 2` seema par off-by-one jaanchte hain.
- 0 se 63 tak har width barabar sambhav wali IDs, kyunki saadi random IDs ki width lagbhag hamesha 62 ya 63 hoti hai.

Aam galtiyan:

- `__builtin_clzll` ki jagah `__builtin_clz`, ya `64 - ...` ki jagah `32 - ...`.
- `__builtin_clzll(0)` bulaana.
- Exact bit index ke liye `Math.log(x) / Math.log(2)` ya `math.log2(x)`.
- `x = 0` ke liye `0 1` print karna.
- `2^k` ko width `k` dena.

Is chapter ke related problems: `lowest-lit-bulb` (doosra sira: sabse neecha set bit aur `x & -x`), `next-power-of-two-crates` (`x` se upar ki sabse chhoti power of two, jo `2^w` hai jab `x` power of two na ho), aur `flip-count-between-codes` (popcount aur sabse neecha alag bit).

Interview follow-ups:

- **Top bit ki value `2^h` kaise nikaaloge?** C++ me `1LL << h`, Java me `1L << h` ya `Long.highestOneBit(x)`. Python me `1 << (x.bit_length() - 1)`.
- **Bina kisi builtin ke top bit O(log 64) kadamon me kaise dhoondhoge?** Bits par binary search: agar `x >> 32` non-zero hai, 32 jodo aur shift karo; phir 16, 8, 4, 2, 1 aazmao. 64 bits ke liye ye 6 kadam hain.
- **Decimal string ke roop me diye bahut bade `x` ka `floor(log2(x))` kya hai?** Big integers se binary me badlo, ya ankon ki ginti se andaaza lagao aur phir `2^h ≤ x < 2^(h+1)` exact jaanch kar sudhaaro.
- **`n` leaves wale segment tree ko kitne levels chahiye?** `n - 1` ki width, plus 1. Wahi sawaal doosre roop me.
- **Kya `x` power of two hai?** `x > 0` aur `x & (x - 1) == 0`; tab `x` me theek 1 bit hai, `h` par.

**Revision card:** width `w = 64 - __builtin_clzll(x)` (`x = 0` par 0, pehle branch) / `64 - Long.numberOfLeadingZeros(x)` / `x.bit_length()`; top bit `h = w - 1` (0 ke liye -1); `2^k` ko `k + 1` bits; floating-point `log` nahi; `2^h` ko `1LL << h` / `1L << h` se banao.

**Number ki width bits ki ginti hai, to bits gino: leading-zero instruction har 64-bit value ke liye exact hai, jabki floating-point logarithm tabhi tak exact hai jab tak numbers dilchasp nahi ho jaate.**
