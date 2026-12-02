## Samasya

**Jhalar ki har state `x` ek 64-bit number hai, aur bulb `i` tab jalta hai jab `x` ka bit `i` 1 ho (bits 0 se gine jaate hain, yaani sabse neeche wale bit se). Har `x` ke liye value `x & -x` print karo, yaani wo number jo sirf sabse neeche jalte bulb ko rakhta hai, aur us bulb ka index.**

```
Input:
4
12
7
40
96

Output:
4 2
1 0
8 3
32 5
```

`12` binary me `1100` hai. Bits 0 aur 1 ki value 0 hai, bit 2 ki value 1 hai. To sabse neecha jalta bulb, bulb 2 hai, aur jis number me sirf wahi bulb jalta hai wo binary me `100` hai, yaani 4. Hum `4 2` print karte hain. Isi tarah `7 = 111` se `1 0` milta hai, `40 = 101000` se `8 3`, aur `96 = 1100000` se `32 5`.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki har line ke 2 numbers ka matlab kya hai, kyunki ye ek hi bulb ke 2 roop hain.

State `x` 63 switches ki ek line hai jo 1 number me likhi hai. Bulb `i` theek tab jalta hai jab `x` ka **bit `i`** 1 ho, aur bits **neeche 0 se** gine jaate hain (binary text ka right wala sira). Electrician bulb 0 se upar chadhta hai aur pehle jalte bulb par rukta hai. Wo bulb `x` ka **sabse neecha set bit** hai.

Us bulb ke liye hum 2 cheezein print karte hain:

- **Value** `x & -x`. Ye wo number hai jisme sirf wahi 1 bit hai, aur kuch nahi. Agar sabse neecha jalta bulb, bulb `i` hai, to ye value `2^i` hai.
- **Index** `i`, us bulb ki jagah, 0 se gini hui.

To ye 2 numbers bandhe hue hain: value hamesha `2^i` hoti hai. Example me `4 = 2^2` aur index 2 hai; `32 = 2^5` aur index 5 hai. Agar tum aisi value print karo jo power of two nahi hai, ya aisa index jo value se mel nahi khaata, to kuch galat hai.

Ab wo details jo code tay karti hain:

- **`x` kam se kam 1 hai.** Kam se kam 1 bulb jalta hai, to jawab hamesha maujood hai. Hume kabhi `x = 0` sambhaalna nahi padta.
- **`x` itna bada ho sakta hai: `2^63 - 1`.** Ye 63 bits hain, sab 1. Ye 32-bit `int` me nahi aata. Signed 64-bit type me aata hai: C++ me `long long`, Java me `long`.
- **Index 62 tak ja sakta hai.** `x = 2^62` me sirf sabse upar ka bulb jalta hai, aur print hone wali value `2^62 = 4611686018427387904` hai, ek 19 ankon ka number.
- **Har query ki ek line,** input ke kram me.

Hal ka dhaancha, hal jaanne se pehle:

```
read q -> for each x: find the lowest bit that is 1 -> print 2^i and i
```

> **Note:** Code se pehle har value ka type tay karo. Yahan `x`, value `x & -x`, aur jo bhi mask tum banao, sabko 64 bits chahiye. Sirf index, zyada se zyada 62, `int` me aata hai. Bit problems ke zyaadatar galat jawab ek 32-bit value hoti hai jo 64-bit task me chhupi baithi hai.

### Input ke sawaal

- Kitni queries? **1 se 2 · 10^4 tak.**
- `x` kitna chhota ho sakta hai? **1.** Tab sirf bulb 0 jalta hai.
- `x` kitna bada ho sakta hai? **`2^63 - 1`,** yaani `9223372036854775807`. 64-bit signed type ise rakh leta hai.
- Kya `x` 0 ya negative ho sakta hai? **Nahi.** Kam se kam 1 bulb jalta hai.
- Kya kai bulbs jal sakte hain? **Haan.** Hume unme se sabse neecha chahiye, na sabse upar wala, na ginti.

### Output ke sawaal

- Kya jawab hamesha hai? **Haan,** kyunki `x ≥ 1`.
- Kya value badi ho sakti hai? **Haan,** `2^62` tak. Ise 64-bit number ki tarah print karo.
- Kya jawab unique hai? **Haan.** Sabse neecha set bit theek 1 hai.

Sawaal chhote hain, par har ek code badalta hai: 64-bit type, 0 ke liye koi special case nahi, aur kis disha me dhoondhna hai.

Ab task samajh aa gaya. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain.

**Example 1:** `12, 7, 40, 96` → `4 2`, `1 0`, `8 3`, `32 5`.

**Kyun ye example?** Numbers chhote hain, to unka binary dimaag me likh sakte ho. Sabse neecha jalta bulb har baar alag jagah aata hai: 2, 0, 3 aur 5. `7` me bulb 0 jalta hai, sabse aasan case. `96` me 2 jalte bulbs paas-paas hain, aur hume neeche wala chunna hai.

**Example 2:** `6442450944, 4611686018427387904, 9223372036854775807` → `2147483648 31`, `4611686018427387904 62`, `1 0`.

**Kyun ye example?** Ye wo values hain jo 32-bit code ko tod deti hain. `6442450944` hai `3 · 2^31`, to iska sabse neecha jalta bulb, bulb 31 hai, aur value `2^31` sabse bade `int` se 1 zyada hai. `2^62` me sirf sabse upar ka bulb jalta hai. `2^63 - 1` me saare 63 bulbs jalte hain, aur jawab sabse chhota mumkin hai, `1 0`.

**Example 3:** `64, 1536, 42949672960` → `64 6`, `512 9`, `8589934592 33`.

**Kyun ye example?** `64` power of two hai, to isme 1 jalta bulb hai, aur value khud `x` hai. `1536 = 1024 + 512`, to bits 9 aur 10 jalte hain aur jawab neeche wala hai, 512. `42949672960 = 5 · 2^33` ka sabse neecha bulb bit 31 ke upar hai, jahan har 32-bit shortcut fail hota hai.

Chalo `40` par bulb 0 se shuru karte hain, jaise electrician chadhta hai. `40` binary me `101000` hai.

- Bulb 0: `40` ka bit 0 hai 0. Bujha, aage chadho.
- Bulb 1: bit 1 hai 0. Bujha.
- Bulb 2: bit 2 hai 0. Bujha.
- Bulb 3: bit 3 hai 1. Jal raha hai! Ruko.

Index 3 hai aur value `2^3 = 8`. Hum `8 3` print karte hain.

`x` ka bit `i` padhne ke liye hum `x` ko `i` jagah right shift karte hain, taaki bit `i` jagah 0 par aa jaaye, aur `& 1` se sirf jagah 0 rakhte hain: **`(x >> i) & 1`**. `40 >> 3 = 5 = 101` ke liye `5 & 1 = 1`. Jal raha hai.

Observations:

- **Jawab `x` ke binary text me right se pehla 1 hai.**
- **Us bit ke neeche sab kuch 0 hai,** definition se hi. Uske upar kuch bhi ho sakta hai.
- **Value aur index ek hi baat kehte hain:** value `= 2^index`.
- **Zyada se zyada 63 bits hain,** to bits par koi bhi loop 63 kadam me khatam hota hai.

### Brute force

Seedha tareeka bilkul electrician ki chadhai hai: bits par 0 se upar ek direct loop.

```
for each x:
    i = 0
    while bit i of x is 0:
        i = i + 1
    print 2^i, i
```

Ye saaf taur par sahi hai: ye bits ko neeche se kram me jaanchta hai aur pehle 1 par rukta hai. Loop hamesha rukta hai, kyunki `x ≥ 1` me kam se kam 1 bit set hai.

Ye kitna dheema hai? Har query me zyada se zyada 63 kadam, to kul zyada se zyada `2 · 10^4 · 63`, lagbhag 1.3 · 10^6 kadam. Ye tez hai. Imaandari se kahein: **is problem ke liye brute force pehle se kaafi tez hai.** Yahi hamara `brute.py` hai. To kuch aur kyun seekhein?

Kyunki ye loop wo idea nahi hai jiske baare me ye chapter hai, aur aage tum ise use nahi karoge. Fenwick tree me, ek structure jo jaldi milega, `x & -x` doosre loops ke andar laakhon baar nikalta hai, aur har baar 63 kadam ka loop kharcha guna kar dega. Ek 1 kadam ka formula hai. Wo kyun chalta hai ye seekhna two's complement sikhaata hai, jo memory me integers kaise rehte hain uske baare me sabse kaam ki akeli baat hai.

Brute force me ek jaal bhi hai jisse tez tareeka bach jaata hai. Print ke liye `2^i` banane ko bahut log `1 << i` likhte hain. C++ aur Java me `1` ek `int` hai, to `1 << i` 32 bits me banta hai. Is par neeche lautenge, kyunki yahan ka sabse aam galat jawab yahi hai.

> **Note:** Jab brute force kaafi tez ho, tab bhi behtar idea seekho agar wo ek building block hai. Yahan `x & -x` 1 operation hai, aur ye Fenwick trees me aur kai bit tricks me phir aata hai. Chhote auzaar jo tum achchhe se samajhte ho, un bade auzaaron se zyada kaam ke hain jinhe tum sirf copy karte ho.

### Optimal

1 kadam wala idea hai **`x & -x`**. Ye kyun chalta hai, ye dekhne ke liye jaanna hoga ki `-x` binary me kaisa dikhta hai.

Computer negative integers ko **two's complement** me rakhte hain. Niyam hai: `-x = ~x + 1`. Yahan `~x`, `x` ka har bit palat deta hai: har 0 ek 1 ban jaata hai aur har 1 ek 0.

Chalo `x = 40` lete hain aur 8 bits me kaam karte hain taaki tasveer chhoti rahe. (64 bits me left ke extra bits bhi aise hi chalte hain.)

```
x      = 0010 1000      (40)
~x     = 1101 0111      (flip every bit)
~x + 1 = 1101 1000      (add 1: the 1s at the bottom carry)
x & -x = 0000 1000      (8)
```

Dekho kya hua, hissa-hissa:

1. **`x` ke sabse neeche 1 ke neeche**, `x` me zeros hain: bits 0, 1, 2. `~x` me ye ones hain. Neeche ki ones ki line me 1 jodne se wo sab zeros ban jaate hain aur 1 upar carry hota hai.
2. **Carry `x` ke sabse neeche 1 par girta hai.** `~x` me wo bit 0 tha (kyunki `x` me wo 1 tha). Carry use 1 bana deta hai, aur carry wahin ruk jaata hai.
3. **Uske upar kuch nahi badalta:** wo bits palte hue hi rehte hain, `x` ke ulte.

To `-x` sabse neeche 1 par `x` se milta hai (dono 1), uske neeche milta hai (dono 0), aur uske upar bilkul ulta hai. **`x` aur `-x` ka AND sirf wahan 1 hai jahan dono 1 hain, aur wo sirf sabse neecha 1 hai.** Ye har `x ≥ 1` ke liye saabit karta hai.

Chalo baaki examples jaanchte hain:

- `x = 12 = 1100`. `~x` ka ant `0011` hai, plus 1 se `0100`. Upar ke bits ulte hain. `x & -x = 0100 = 4`. Sahi.
- `x = 7 = 0111`. `~x` ka ant `1000` hai, plus 1 se `1001`. `x & -x = 0001 = 1`. Sahi.
- `x = 96 = 0110 0000`. `-x` ka ant `1010 0000` hai. `x & -x = 0010 0000 = 32`. Sahi.

Ab index. Value `low = x & -x` hai `2^i`, aur hume `i` chahiye. Ye sabse neeche 1 ke neeche zeros ki ginti hai, jise **trailing zeros** kehte hain. Har bhasha me ye built in hai:

- C++: `__builtin_ctzll(x)` ("count trailing zeros", 64-bit ke liye `ll`).
- Java: `Long.numberOfTrailingZeros(x)`.
- Python: `low.bit_length() - 1`, kyunki `2^i` ko `i + 1` bits chahiye.

Zyaadatar computers par ye 1 machine instruction hain, loop nahi.

Ab lalchaane wale galat raaste.

Pehla hai **32-bit shift**. Ek learner brute force aise likhta hai:

```
for (int i = 0; i < 63; i++)
    if (x & (1 << i)) { print (1 << i), i; break; }
```

Ye Example 1 paas kar leta hai. **Lekin ye galat jawab deta hai!** C++ me `1` ek `int` hai, aur `int` ko 32 ya zyada se shift karna **undefined behaviour** hai: compiler kuch bhi bana sakta hai. Java me `int` ka shift count modulo 32 liya jaata hai, to `1 << 40` chupchaap `1 << 8 = 256` ban jaata hai, aur `1 << 31` negative number `-2147483648` hai. Example 2 me pehle number ka sabse neecha bulb 31 hai, aur Java loop `-2147483648 31` print karta hai. Fix hai `1` ko 64-bit value banana: **C++ me `1LL << i`, Java me `1L << i`.** Tab shift 64 bits me hota hai, aur 0 se 62 tak har `i` safe hai.

Seekh: **shift ka type uske left side ka type hai.** `x` ka 64-bit hona madad nahi karta; `1` ko 64-bit hona chahiye.

Doosra galat raasta hai **32-bit trailing-zero ginti**. `__builtin_ctz` ek `unsigned int` leta hai. Agar tum `long long` doge, to wo neeche ke 32 bits tak kat jaata hai. `42949672960 = 5 · 2^33` ke liye wo 32 bits sab 0 hain, aur `__builtin_ctz(0)` undefined hai. 64-bit values ke liye **`__builtin_ctzll`** use karo. Yahi baat `__builtin_popcount` vs `__builtin_popcountll` aur `__builtin_clz` vs `__builtin_clzll` par bhi lagti hai.

Teesra galat raasta hai **disha**. Kuch learners bulb 62 se neeche 0 tak scan karte hain aur pehle jalte bulb par rukte hain. Isse **sabse upar** jalta bulb milta hai. `12 = 1100` par ye `4 2` ki jagah `8 3` print karta hai. Ye sirf tab sahi hai jab theek 1 bulb jale, jaise `64`. Sawaal sabse neeche wala maangta hai, to neeche se chadho, ya `x & -x` use karo, jisme galat karne ko koi disha hi nahi.

Ek juda hua trick, iske saath jaanne laayak: **`x & (x - 1)`** sabse neeche 1 ko rakhne ki jagah hata deta hai. `12 & 11 = 1100 & 1011 = 1000 = 8`. Dono saath: `x & -x` sabse neecha bulb hai, `x & (x - 1)` sabse neeche bulb ke alawa sab kuch, aur dono ka jod `x` hai. Inhe mila mat dena: `12` par `x & (x - 1)` 8 deta hai, 4 nahi.

Kya signed type me `-x` safe hai? Haan, yahan. `x` zyada se zyada `2^63 - 1` hai, aur `-(2^63 - 1)` signed 64-bit type me aata hai. Sirf ek value jiska negation overflow hota hai wo `-2^63` hai, aur wo input nahi hai.

**C++: value aur index 64 bits me.**

```cpp
long long x;
cin >> x;
long long low = x & -x;          // only the lowest 1 of x
int i = __builtin_ctzll(x);      // zeros below it; ll = 64-bit
cout << low << " " << i << "\n";
// If you build 2^i yourself, write 1LL << i, never 1 << i.
```

**Java: wahi `long` ke saath.**

```java
long x = in.nextLong();
long low = x & -x;                       // only the lowest 1 of x
int i = Long.numberOfTrailingZeros(x);   // zeros below it, in 64 bits
out.append(low).append(' ').append(i).append('\n');
// If you build 2^i yourself, write 1L << i, never 1 << i.
```

Java me `Long.lowestOneBit(x)` bhi hai, jo theek `x & -x` lautata hai. Ise use karna theek hai, bas tumhe pata ho ki andar ye kya karta hai.

## Code likho

Agar two's complement ki tasveer saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya `x` 64-bit type me padha gaya (`long long`, `long`, ya JavaScript me BigInt)?
- Kya value `x & -x` hai, `x & (x - 1)` nahi?
- Kya index 64-bit builtin se gina gaya (`ctzll`, `Long.numberOfTrailingZeros`)?
- Agar koi mask shift se bana hai, kya uska left side `1LL` ya `1L` hai?
- Kya har query ki 1 output line hai, input ke kram me?

[[code-tabs]]

Saare 5 programs har query me 1 AND aur 1 trailing-zero ginti karte hain. C++, Java aur C signed 64-bit integers use karte hain, jo `2^63` se neeche har `x` rakh lete hain. JavaScript numbers sirf 2^53 tak exact hain, isliye JavaScript program BigInt use karta hai; BigInt anant bits wale two's complement ki tarah chalta hai, to `x & -x` wahan bhi kaam karta hai. Python integers kabhi overflow nahi hote, aur `bit_length` index deta hai. C++ aur Java programs output ko ek string me jama karke ek baar print karte hain, kyunki 2 · 10^4 alag prints dheeme hain.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain ki `x & -x` har baar sabse neecha 1 kaise chunta hai.

[[visual:lowest-bulb-dry-run]]

`12 = 1100` ke liye AND 4 rakhta hai, jo `2^2` hai. `7 = 111` ke liye 1 rakhta hai. `40 = 101000` ke liye 8 rakhta hai, aur `96 = 1100000` ke liye 32. Har baar index wahi power hai jo value me 2 par lagti hai.

**Time complexity:** har query O(1), kul O(q). Har ek me 1 negation, 1 AND aur 1 trailing-zero instruction. Brute force har query O(63) hai, jo in limits par bhi theek hai; formula ka faayda ye hai ki wo bade algorithms ke andar 1 kadam hi rehta hai.

**Space complexity:** output text ke alawa O(1).

Dilchasp observations:

- **`-x = ~x + 1`.** +1, `~x` ke trailing ones se carry hota hai aur `x` ke sabse neeche 1 par rukta hai.
- **`x & -x` sabse neecha 1 rakhta hai; `x & (x - 1)` use hatata hai.** Ek hi baat ke 2 pehlu.
- **Shift ka type uske left side ka hota hai.** `1 << 40` ek `int` shift hai; `1LL << 40` (C++) aur `1L << 40` (Java) 64-bit hain.
- **Builtins ke 32-bit aur 64-bit naam hain.** `ctz` vs `ctzll`, `popcount` vs `popcountll`.
- **Value `2^index` hai.** Kisi bhi output line ki jhatpat jaanch.

Humne kaise test kiya:

- Brute force ne, bit 0 se chadhte hue, har chhota test jaancha.
- Wo tests jinme sabse neecha jalta bulb 31 ya upar hai, Java ka `int` shift pakadte hain, jo negative value ya galat index print karta hai.
- Wo tests jinme sabse neecha jalta bulb 32 ya upar hai, 64-bit value par `__builtin_ctz` pakadte hain.
- Kai jalte bulbs wale tests, jaise `2^62 + 1`, upar se scan pakadte hain.
- Kinaaron ke tests: `x = 1`, `x = 2^62`, `x = 2^63 - 1`, aur 2^31 aur 2^32 ke paas ki powers of two.
- 2 · 10^4 queries ke random tests jinme sabse neecha bit 0 se 62 tak barabar faila hai, kyunki saade random numbers lagbhag hamesha bit 0, 1 ya 2 par khatam hote hain.

Aam galtiyan:

- Mask ko 32-bit `int` me `1 << i` se banana.
- `__builtin_ctzll` ki jagah `__builtin_ctz` use karna.
- Upar se scan karna, jo sabse upar jalta bulb dhoondhta hai.
- `x & -x` ki jagah `x & (x - 1)` print karna.
- `x` ko `int` me padhna aur upar ke bits kho dena.

Is chapter ke related problems: `switch-panel-bit-check` (bit `i` ko `(x >> i) & 1` se padho), `highest-bit-of-ids` (doosra sira: sabse upar jalta bit), aur `flip-count-between-codes` (wo bits gino jahan 2 codes alag hain, bonus me sabse neecha wala).

Interview follow-ups:

- **Har jalta bulb, sabse neeche wala pehle, kaise dekhoge?** Dohrao: `low = x & -x`, use use karo, phir `x = x - low` (ya `x &= x - 1`). Loop har set bit par ek baar chalta hai, har bit par nahi.
- **Usi tarah set bits kaise gine?** Us loop ke chakkar gino. Ye Kernighan ka popcount hai, aur kam bits set hon to tez hai.
- **`x | (x - 1)` kya hai?** Ye sabse neeche 1 ke neeche ka har bit jala deta hai. Aur `x ^ (x - 1)` sabse neecha 1 aur uske neeche ke saare zeros ko ones bana kar deta hai, jo `2 · low - 1` hai.
- **Fenwick tree `x & -x` kyun use karta hai?** Har index `x`, `x` par khatam hone wale `x & -x` lambaai ke block ka zimmedaar hai, to `x & -x` ki chhalaang O(log n) kadam me blocks ke beech chalti hai.
- **Agar `x` 0 ho sakta?** `0 & -0 = 0` aur trailing-zero builtins 0 par undefined hain, to 0 ko pehle sambhaalo aur kaho "koi bulb nahi jal raha".

**Revision card:** sabse neeche set bit ki value `x & -x`, index `__builtin_ctzll(x)` / `Long.numberOfTrailingZeros(x)`; `-x = ~x + 1`; shifts me `1LL << i` (C++) aur `1L << i` (Java); value `= 2^index`.

**`-x` wahi `x` hai jisme sabse neeche 1 ke upar ka har bit palta hua hai, to `x & -x` akela wahi sabse neecha 1 hai: tasveer ek baar seekho, aur har 64-bit shift me left par `1LL` ya `1L` rakho.**
