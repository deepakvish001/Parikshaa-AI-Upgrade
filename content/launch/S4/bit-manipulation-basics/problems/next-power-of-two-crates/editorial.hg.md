## Samasya

**`q` order sizes `x` (1 ≤ x ≤ 10^18) me se har ek ke liye, agar `x` power of two hai to `YES` print karo, warna wo sabse chhota power of two print karo jo `x` se bada hai.**

```
Input:
6
1 8 12 5 1000 64

Output:
YES
YES
16
8
1024
YES
```

Powers of two hain 1, 2, 4, 8, 16, 32, 64, aur aage. 1, 8 aur 64 us list me hain, to unhe `YES` milta hai. 12 8 aur 16 ke beech hai, to jawab 16 hai. 5 4 aur 8 ke beech hai, to 8. 1000 512 aur 1024 ke beech hai, to 1024.

## Samasya samjho

Seedhe code par mat koodo. Statement ke do shabdon ko dhyaan se dekhna hai: "power of two" aur "se bada".

**Power of two** hai `2^k` kisi poore number `k ≥ 0` ke liye: `2^0 = 1`, `2^1 = 2`, `2^2 = 4`, ... To **1 power of two hai.** Log ise aksar bhool jaate hain, kyunki "1 = 2 ki power 0" ek trick jaisa lagta hai, par statement aur machine dono ise ginte hain.

Binary me power of two khaas dikhta hai: **theek ek 1 bit**, uske baad zeros. `1 = 1`, `8 = 1000`, `64 = 1000000`. Har doosre positive number me kam se kam 2 ones hain: `12 = 1100`, `5 = 101`.

Doosra jawab hai **`x` se bada sabse chhota power of two.** Agar `x` power of two nahi hai, to wo 2 padosi powers ke beech strictly baitha hai, `2^h < x < 2^(h+1)`, aur jawab `2^(h+1)` hai. Yahan `h` `x` ke **sabse upar wale 1 bit** ka index hai (bits 0 se gine jaate hain, sabse neeche wale bit se). `x = 12 = 1100` ke liye sabse upar ka 1 bit 3 hai, to `2^3 = 8 < 12 < 16 = 2^4`, aur jawab 16 hai.

To plan ke 2 hisse hain:

```
for each x:
    if x has exactly one 1 bit: print YES
    else: h = index of the highest 1 bit; print 2^(h+1)
```

> **Note:** "Se bada" aur "kam se kam" ka fark kai problems me maayne rakhta hai. Yahan us branch tak pahunchne wale har `x` ke liye dono same number dete hain, kyunki non-power kabhi power ke barabar nahi ho sakta. Phir bhi check karo: jab `x` khud power hai to hum `YES` print karte hain, `x` nahi aur `2x` nahi.

### Input ke sawaal

- Kitne orders? **1 se 4 · 10^4 tak.**
- `x` kitna bada? **1 se 10^18 tak.** C++ me `long long` aur Java me `long` chahiye. `x = 0` kabhi nahi aata.
- Kya `x` 1 ho sakta hai? **Haan,** aur jawab `YES` hai.

### Output ke sawaal

- Print hua number kitna bada ho sakta hai? Kyunki `10^18 < 2^60 = 1152921504606846976`, `x` ka sabse upar ka bit zyada se zyada bit 59 hai, to jawab zyada se zyada `2^60` hai. **Ye signed 64-bit integer me fit hota hai** (jo `2^63 - 1` tak jaata hai), par `int` me nahi.
- Theek shabd? **`YES` capitals me.**

Chhote sawaal, par ye types (har jagah 64-bit) aur edge cases (1, sabse bada `x`) tay karte hain.

## Hal tak pahuncho

Kuch examples haath se karte hain.

**Example 1:** `1 8 12 5 1000 64` → `YES YES 16 8 1024 YES`.

**Kyun ye example?** Isme sabse chhota `x` (1, ek power), 2 aur powers, aur powers ke beech ke 3 numbers hain. Ye itna chhota hai ki dimaag me check ho jaaye.

**Example 2:** `576460752303423489 576460752303423488 1000000000000000000 2147483648 2147483649` → `1152921504606846976 YES 1152921504606846976 YES 4294967296`.

**Kyun ye example?** `576460752303423488` `2^59` hai, aur pehla number `2^59 + 1` hai, usse sirf 1 upar. `10^18` sabse bada `x` hai, aur uska jawab `2^60` sabse bada output hai. `2^31` aur `2^31 + 1` 32-bit `int` ki seema par baithe hain. Ye example floating-point math aur 32-bit shifts ko todta hai.

**Example 3:** `3 7 2 1023 1025` → `4 8 YES 1024 2048`.

**Kyun ye example?** Wo numbers jo power se 1 neeche hain (3, 7, 1023) aur 1 upar (1025). Yahin "se bada" me off-by-one dikhta hai.

Example 1 par index 0 se shuru karte hain aur dheema tareeka lete hain: powers of two par upar chalo jab tak `x` tak na pahuncho ya usse aage na nikal jao.

- `x = 1`: `p = 1` se shuru. `p = x`, to `YES`.
- `x = 8`: `1, 2, 4, 8`. Theek 8 par pahunche: `YES`.
- `x = 12`: `1, 2, 4, 8, 16`. 16 pehla power hai jo 12 se neeche nahi, aur barabar nahi, to 16 print karo.
- `x = 5`: `1, 2, 4, 8`. 8 print karo.
- `x = 1000`: `1, 2, 4, ..., 512, 1024`. 1024 print karo.
- `x = 64`: `1, 2, ..., 32, 64`. `YES`.

Observations:

- **Doubling walk chhota hai.** Har kadam `p` ko double karta hai, to wo zyada se zyada 60 kadam me `10^18` tak pahunchta hai.
- **Power of two me theek ek 1 bit hai.** "Kya `x` power of two hai?" wahi hai jo "kya `x` me akela 1 bit hai?".
- **Jawab sirf sabse upar wala bit tay karta hai.** 1000 aur 1023 ke neeche ke bits alag hain, par sabse upar ka bit same (bit 9), aur jawab same, 1024.
- **Sab kuch 64 bits me aata hai.** Sabse bada jawab `2^60` hai.

### Brute force

Doubling walk hamara brute force hai:

```
p = 1
while p < x:
    p = p * 2
if p == x: print YES
else: print p
```

Ye sahi hai: loop pehle power `p ≥ x` par rukta hai. Agar `p == x`, to `x` power hai. Agar nahi, to `p` `x` se bada power hai, aur usse pehle wala, `p / 2`, `x` se chhota tha, to `p` aisa sabse chhota power hai.

Ye kitna slow hai? Har order par zyada se zyada 60 doublings, to sabse bade test ke liye `4 · 10^4 · 60 = 2.4 · 10^6` kadam. **Ye tez hai.** Ye aisa case hai jahan brute force pehle se kaafi accha hai, aur hum ye imaandaari se kehte hain. Hamara C reference bhi yahi loop use karta hai, dhyaan se likha hua. To aur kyun seekhein? Kyunki bit wala nazariya O(1) jawab deta hai, interview yahi chahta hai, aur yahan ke sabse aam "chalaak" shortcuts jaal hain. Chalo unhe dekhte hain.

Walk me ek cheez check karni hai: kya `p` overflow ho sakta hai? Wo pehle aise power par rukta hai jo kam se kam `x` ho, aur `x ≤ 10^18 < 2^60`, to `p` kabhi `2^60` se aage nahi jaata. Agar `x` `2^63 - 1` tak ja sakta, to agla power `2^63` hota, jo signed 64-bit integer me fit **nahi** hota, aur loop overflow ho jaata. 10^18 ki hamari limit ise safe rakhti hai.

**Galat mod 1: `log2` use karo.** "`x` power of two hai jab `log2(x)` poora number ho, aur agla power `2^ceil(log2(x))` hai." Example 1 par ye sahi jawab print karta hai. **Lekin ye galat jawab deta hai!** Ek `double` me sirf 53 bits ki precision hoti hai. `2^59 + 1` ko 60 bits chahiye, to `double` me badalne par wo `2^59` tak round ho jaata hai. Phir `log2` theek `59.0` lautata hai, aur program aise number ke liye `YES` print karta hai jo power of two nahi. Har bade power of two ke paas float `x` ko uske padosiyon se alag nahi kar sakta. Ye andha hissa kitna chauda hai? Ek `double` 53 significant bits rakhta hai. `2^59` ke theek upar 2 padosi `double` values ka fark `2^(59 - 52) = 2^7 = 128` hai, aur theek neeche ye fark 64 hai. To `2^59 - 32` se `2^59 + 64` tak ka har integer ek hi `double` me round hota hai, theek `2^59`, aur `log2` un sab ke liye 59 kehta hai. Ye 97 alag orders hain, aur unme se sirf 1 power of two hai. Jitna upar jao, fark utna chauda: `2^60` ke paas ye 256 hai. `pow(2, 59)` aur `ceil` bhi ise theek nahi kar sakte, kyunki jaankaari usi pal kho gayi jab `x` `double` bana. Seekh: **integers ke exact sawaalon ke liye integers me hi raho.** Floating point naap ke liye hai, bits ginne ke liye nahi.

### Optimal

Bit wala nazariya dono hisse O(1) me deta hai.

**Hissa 1: kya `x` power of two hai?** `x - 1` ko dekho. 1 ghataane se `x` ka sabse neeche ka 1 bit 0 ban jaata hai aur uske neeche ka har 0 1 ban jaata hai:

```
x     = 1100   (12)
x - 1 = 1011   (11)
x & (x - 1) = 1000   (8): the lowest 1 bit is gone
```

To `x & (x - 1)` hai `x` jiska **sabse neeche ka 1 bit hata diya gaya.** Agar `x` me theek ek 1 bit hai, to use hataane par 0 bachta hai:

```
x     = 1000   (8)
x - 1 = 0111   (7)
x & (x - 1) = 0000
```

1 ghataana theek yahi kyun karta hai? Ye school ke ghataav wala udhaar (borrow) hai, base 2 me. 1 hataane ke liye hum bit 0 dekhte hain. Agar wo 1 hai, to 0 ban jaata hai aur kaam khatam. Agar wo 0 hai, to udhaar lena padta hai: wo 1 ban jaata hai, aur hum agle bit par jaate hain, aur aise hi, jab tak pehla 1 na mile, jo udhaar chukaata hai aur 0 ban jaata hai. Us pehle 1 se upar ka har bit waisa hi rehta hai. Example 1 ke 1000 par dekho:

```
x       = 1111101000   (1000)
x - 1   = 1111100111   (999)
x & (x - 1) = 1111100000   (992)
```

1000 ka sabse neeche ka 1 bit 3 hai. Bits 0 se 2 0 the aur 1 ban gaye, bit 3 0 ban gaya, aur bits 4 se 9 same rahe. AND sirf wo bits rakhta hai jo dono me 1 hain, to bits 0 se 3 sab 0 ban jaate hain aur upar ka hissa, `1111100000`, bachta hai. 992 0 nahi hai, to 1000 power of two nahi, jaisa socha tha.

To **`x` power of two tabhi hai jab `x & (x - 1) == 0`** (`x > 0` ke liye; `x = 0` ke liye bhi test 0 kehta hai, par `x = 0` yahan kabhi nahi aata).

**Galat mod 2: brackets.** C, C++ aur Java me `==` `&` se **zyada kas ke** baandhta hai. To bina bahar ke brackets ke `x & (x - 1) == 0` ka matlab hai `x & ((x - 1) == 0)`. C++ me ye compile hota hai (comparison 0 ya 1 ban jaata hai), aur ye 1 sirf tab hai jab `x = 1`. Har doosra power, jaise 8 ya 64, "power nahi" kehlaata hai. Java me ye compile bhi nahi hota, kyunki `long & boolean` allowed nahi. **Hamesha `(x & (x - 1)) == 0` likho.** Python alag hai: wahan `&` `==` se zyada kas ke baandhta hai, to bina brackets ke chalta hai, par brackets likhne ki koi keemat nahi.

**Hissa 2: sabse upar ka 1 bit.** Agar `x` power nahi hai, to jawab `2^(h+1)` hai, jahan `h` sabse upar ke 1 bit ka index hai. Har language me `h` paane ka tez tareeka hai:

- **C++:** `__builtin_clzll(x)` 64-bit `unsigned long long` ke leading zeros ginta hai, to `h = 63 - __builtin_clzll(x)`. `x = 0` ke liye ye undefined hai, jo yahan theek hai kyunki `x ≥ 1`. `ll` par dhyaan do: `__builtin_clz` 32-bit `unsigned int` par chalta hai aur `x` ko kaat dega.
- **Java:** `h = 63 - Long.numberOfLeadingZeros(x)`. (`Integer.numberOfLeadingZeros` 32-bit wala hai.)
- **Python:** `h = x.bit_length() - 1`.
- **Haath se:** `x` ko right shift karo jab tak wo 0 na ho jaaye aur shifts gino, zyada se zyada 60 kadam.

`x = 12 = 1100` ke liye `h = 3`. `x = 1000` ke liye `h = 9` (`2^9 = 512 ≤ 1000 < 1024`). `x = 10^18` ke liye `h = 59`.

**Galat mod 3: shift literal.** Ab hum `2^(h+1)` shift se banate hain. `1 << (h + 1)` sahi lagta hai, par `1` ek 32-bit `int` hai:

- **C++** me `1 << 32` ya zyada **undefined behaviour** hai, aur `1 << 31` overflow hokar negative number ban jaata hai.
- **Java** me `int` shift count mod 32 liya jaata hai, to `1 << 32` hai `1 << 0 = 1`, aur `1 << 33` 2 hai.

Example 2 par `2^31 + 1` ka `h = 31` hai, aur Java me `1 << 32` 4294967296 ki jagah 1 deta hai. **Literal 64-bit hona chahiye: C++ me `1LL << (h + 1)` aur Java me `1L << (h + 1)`.** `h + 1 ≤ 60` ke saath ye hamesha range me hai.

Example 1 ko bit tareeke se chalaate hain:

- `x = 1`: `1 & 0 = 0`, to `YES`.
- `x = 8`: `8 & 7 = 0`, to `YES`.
- `x = 12`: `12 & 11 = 8`, 0 nahi. `h = 3`, jawab `1 << 4 = 16`.
- `x = 5`: `5 & 4 = 4`, 0 nahi. `h = 2`, jawab `1 << 3 = 8`.
- `x = 1000`: `1000 & 999 = 992`, 0 nahi. `h = 9`, jawab `1 << 10 = 1024`.
- `x = 64`: `64 & 63 = 0`, to `YES`.

Walk wale hi jawab, bina kisi loop ke.

**Ye sahi kyun hai?** Agar `x & (x - 1) == 0`, to `x` me sirf ek 1 bit tha, to `x = 2^k` aur `YES` sahi hai. Warna `x` me kam se kam 2 ones hain, sabse upar wala bit `h` par, to `2^h < x` (baaki ones kuch jodte hain) aur `x < 2^(h+1)` (`h + 1` ya upar koi bit nahi). Unke beech koi power of two nahi hai, to `x` se bada sabse chhota power `2^(h+1)` hai.

**C++:**

```cpp
long long x;
cin >> x;
if ((x & (x - 1)) == 0) {
    cout << "YES\n";
} else {
    int h = 63 - __builtin_clzll(x);     // highest 1 bit, x >= 1
    cout << (1LL << (h + 1)) << "\n";   // 1LL: a 64-bit 1
}
```

**Java:**

```java
long x = in.nextLong();
if ((x & (x - 1)) == 0) {
    out.append("YES\n");
} else {
    int h = 63 - Long.numberOfLeadingZeros(x);
    out.append(1L << (h + 1)).append('\n');   // 1L: a 64-bit 1
}
```

## Code likho

Pehle sanity checks:

- Kya `x` `long long` / `long` me padha gaya?
- Kya test `(x & (x - 1)) == 0` likha hai, bahar ke brackets ke saath?
- Kya 1 ka jawab `YES` hai?
- Kya sabse upar ka bit 64-bit builtin (`__builtin_clzll`, `Long.numberOfLeadingZeros`) se liya gaya?
- Kya jawab `1LL << (h + 1)` / `1L << (h + 1)` se bana?
- Kya code me koi `double` ya `log2` bacha hai? Nahi hona chahiye.

[[code-tabs]]

Python, C++ aur Java programs `x & (x - 1)` aur highest-bit builtin use karte hain. C program dhyaan se likha doubling walk use karta hai, ye dikhaane ke liye ki wo bhi sahi aur tez hai. JavaScript program `BigInt` use karta hai, kyunki `x` `2^53` se aage jaata hai, jahan plain JavaScript numbers exact nahi rehte; wo sabse upar ka bit binary string ki length se leta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain ki `x & (x - 1)` har order ka faisla kaise karta hai.

[[visual:crates-power-dry-run]]

1, 8 aur 64 0 dete hain aur `YES` print karte hain. 12, 5 aur 1000 me ek 1 bit bachta hai, aur unka sabse upar ka bit, ek jagah upar, 16, 8 aur 1024 deta hai.

**Time complexity:** builtins ke saath har order O(1) (ya walk ke saath zyada se zyada 60 kadam), to kul O(q). **Space complexity:** output ke alawa O(1).

Dilchasp observations:

- **`x & (x - 1)` sabse neeche ka 1 bit hataata hai.** Ye sabse kaam ki akeli bit trick hai: power-of-two test, baar-baar hataakar popcount, aur aur bhi.
- **Agla power sirf sabse upar ka bit tay karta hai.** `2^h + 1` se `2^(h+1) - 1` tak ke saare numbers ka jawab same hai.
- **Floats bade integers ke baare me jhooth bolte hain.** `2^53` se upar `double` har integer nahi rakh sakta, aur `log2` 1 ka fark nahi dekh sakta.
- **Operator precedence bit code ka hissa hai.** `&` se pehle `==` har kisi ko ek baar chaunkaata hai.

Humne kaise test kiya:

- Doubling walk ne har chhota test check kiya.
- 59 tak har `k` ke liye `2^k - 1`, `2^k` aur `2^k + 1` wale tests floating-point `log2` ko todte hain.
- 1 ke alawa powers of two wale tests gayab brackets ko todte hain.
- `2^31` se upar `x` wale tests `int` 1 ke saath `1 << (h + 1)` ko todte hain.
- `x = 10^18` sabse bada output `2^60` deta hai, aur `x = 1` sabse chhota case.

Aam galtiyan:

- Bhool jaana ki 1 power of two hai.
- Bina brackets ke `x & (x - 1) == 0`.
- `double` par `log2`, `pow` ya `ceil`.
- `__builtin_clzll` ki jagah `__builtin_clz` (32-bit).
- `1LL << (h + 1)` / `1L << (h + 1)` ki jagah `1 << (h + 1)`.

Interview follow-ups:

- **Kya bina builtin ke agla power mil sakta hai?** Haan, bits ko "phaila kar": `y = x - 1`, phir `y |= y >> 1; y |= y >> 2; y |= y >> 4; y |= y >> 8; y |= y >> 16; y |= y >> 32;` aur jawab `y + 1` hai. ORs ke baad top 1 ke neeche ka har bit bhi 1 hai. `x - 1` se shuru karna power of two ko khud par hi le jaata hai.
- **Agar `x` `2^63 - 1` tak ho sake?** Agla power `2^63` ho sakta hai, jo signed `long long` me fit nahi hota. C++ me `unsigned long long` use karo, ya use special case ki tarah print karo; Java me `Long.toUnsignedString`.
- **`x` se upar na jaane wala sabse bada power of two kya hai?** `1LL << h`, ya Java me `Long.highestOneBit(x)`.
- **`x` me kitne 1 bits hain?** `x & (x - 1)` se sabse neeche wala hataate raho jab tak `x` 0 na ho aur gino, ya `__builtin_popcountll` / `Long.bitCount` use karo.

**Revision card:** power of two ⇔ `x > 0` ke liye `(x & (x - 1)) == 0`; warna jawab `1LL << (h + 1)` jahan `h = 63 - __builtin_clzll(x)` (Java `1L << (h + 1)`, `63 - Long.numberOfLeadingZeros(x)`); 1 `2^0` hai; koi `double` nahi; `x & (x - 1)` ke chaaron taraf brackets.

**Power of two ek akela 1 bit hai: `x & (x - 1)` sabse neeche ka 1 hataata hai aur batata hai ki wo akela tha ya nahi, aur agla power sabse upar ke 1 se ek jagah upar hai, 64-bit 1 se bana.**
