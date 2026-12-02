## Samasya

**Har locker code `2^63` se neeche ka ek number hai, aur uska bit `i` lock ka switch `i` hai (bits 0 se gine jaate hain, yaani sabse neeche wale bit se). Codes `a` aur `b` ke har pair ke liye print karo ki `a` ko `b` banane ke liye kitne switches palatne hain, aur sabse neecha switch jo palatna hai, ya -1 jab codes barabar hon.**

```
Input:
3
10 12
7 7
5 26

Output:
2 1
0 -1
5 0
```

`10` hai `1010` aur `12` hai `1100`. Ye bits 1 aur 2 par alag hain, to 2 switches palatte hain, aur sabse neecha switch 1 hai. `7` aur `7` barabar hain, to 0 switches palatte hain aur koi sabse neecha nahi: `0 -1`. `5 = 00101` aur `26 = 11010` bits 0 se 4 tak har ek par alag hain: `5 0`.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki "switch palatna hai" ka bits me matlab kya hai.

Code 63 switches ki ek line hai jo 1 number me likhi hai. Switch `i` upar hai jab code ka **bit `i`** 1 ho aur neeche jab 0 ho, aur bits binary text ke **right sire par 0 se** gine jaate hain. Purane code `a` ko naye code `b` me badalne ke liye warden theek wahi switches palat-ti hai jahan `a` aur `b` **mel nahi khaate**. Jo switch dono me upar hai, ya dono me neeche, use chhoda jaata hai.

To har pair ke liye hum 2 numbers print karte hain:

- **Ginti** un bit positions ki jahan `a` aur `b` alag hain. Is number ka ek naam hai: `a` aur `b` ki **Hamming distance**.
- **Sabse neechi aisi position**, 0 se gini hui. Agar `a = b`, koi position alag nahi, aur hum **-1** print karte hain.

Ab wo details jo code tay karti hain:

- **Codes 0 ho sakte hain.** 0 code me har switch neeche hai. `0 0` ek valid pair hai, aur uska jawab `0 -1` hai.
- **Codes itne bade ho sakte hain: `2^63 - 1`.** Ye 63 bits hain. 32-bit `int` inme se sirf 31 rakhta hai (aur ek sign). Hume C++ me `long long` aur Java me `long` chahiye.
- **Ginti zyada se zyada 63 hai,** kyunki 63 switches hain.
- **2 codes ki lambaai bahut alag ho sakti hai.** `a = 8` binary me 4 bits ka hai, `b` 63 ka ho sakta hai. `a` ke top ke upar ke switches bhi ginte hain, kyunki wahan `a` me 0s hain.
- **Har pair ki ek line,** input ke kram me.

Hal ka dhaancha, hal jaanne se pehle:

```
read q -> for each a, b: mark the bits where they differ -> count the marks, find the lowest -> print
```

> **Note:** 2 numbers ke baare me "kitni positions alag hain" wala sawaal lagbhag hamesha 1 XOR aur 1 ginti ban jaata hai. Loop likhne se pehle poochho: kya koi ek operation hai jo theek wahi positions mark kare jo mujhe chahiye?

### Input ke sawaal

- Kitne pairs? **1 se 10^4 tak.**
- Code kitna chhota ho sakta hai? **0.** Har switch neeche.
- Kitna bada? **`2^63 - 1`,** yaani `9223372036854775807`. Ye signed 64-bit type me aata hai.
- Kya `a` aur `b` barabar ho sakte hain? **Haan.** Tab jawab `0 -1` hai.
- Kya `a`, `b` se bada ho sakta hai? **Haan.** Kram se farq nahi padta; `a` se `b` palatne me wahi switches lagte hain jo `b` se `a` me.

### Output ke sawaal

- Ginti kitni badi ho sakti hai? **63,** jab `a` aur `b` har jagah alag hon, jaise `2^63 - 1` aur 0.
- Doosra number -1 kab hai? **Theek tab jab `a = b`.**
- Kya jawab unique hai? **Haan.** Dono numbers `a` aur `b` se tay hain.

Sawaal chhote hain, par har ek code badalta hai: 64-bit type, -1 wala case, aur chhote code ke upar ke bits.

Ab task samajh aa gaya. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain.

**Example 1:** `10 12`, `7 7`, `5 26` → `2 1`, `0 -1`, `5 0`.

**Kyun ye example?** Codes chhote hain, to unhe binary me likh kar aankh se mila sakte hain. Isme ek normal pair hai, ek barabar pair (-1 wala case), aur ek pair jisme top tak har bit alag hai. `5 26` me doosra code lamba hai, to ye ye bhi jaanchta hai ki hum `a` ke top bit ke aage dekhte hain.

**Example 2:** `4611686018427387904 0`, `9223372036854775807 0`, `1108101562368 8589934592` → `1 62`, `63 0`, `1 40`.

**Kyun ye example?** Ye wo pairs hain jo 32-bit code tod dete hain. `2^62` aur 0 sirf sabse upar ke switch, 62, par alag hain. `2^63 - 1` aur 0 har jagah alag hain: 63 switches, sabse badi ginti. Teesra pair `2^40 + 2^33` aur `2^33` hai; inme bit 33 saanjha hai aur farq sirf bit 40 par hai. Inke saare farq bit 31 ke upar rehte hain, jahan 32-bit ginti kuch nahi dekhti.

**Example 3:** `9223372036854775807 9223372032559808512`, `8 0`, `0 0` → `32 0`, `1 3`, `0 -1`.

**Kyun ye example?** Pehla pair `2^63 - 1` (sab 1s) aur `2^63 - 2^32` (1s sirf bit 32 se upar) hai. Ye neeche ke 32 bits, bits 0 se 31, par alag hain, to 32 switches palatte hain. `8 0` ek akela switch hai, 3. `0 0` sabse chhota barabar pair hai.

Chalo pair `10 12` par bit 0 se shuru karte hain aur switch-switch milaate hain.

```
bit:   3 2 1 0
a=10:  1 0 1 0
b=12:  1 1 0 0
```

- Bit 0: `a` me 0, `b` me 0. Same.
- Bit 1: `a` me 1, `b` me 0. **Alag.** Ye pehla farq hai, to sabse neecha 1 hai.
- Bit 2: `a` me 0, `b` me 1. **Alag.**
- Bit 3: dono 1. Same.
- Bits 4 aur upar: dono 0. Same.

2 farq, sabse neecha bit 1 par: `2 1`.

Code ka bit `i` padhne ke liye hum **`(a >> i) & 1`** use karte hain: right shift karo taaki bit `i` jagah 0 par aa jaaye, phir sirf jagah 0 rakho.

Observations:

- **Hume sirf wahan matlab hai jahan bits mel nahi khaate.** Jahan mel khaate hain, wahan value se farq nahi padta.
- **"Mel nahi khaate" ke liye ek operator hai:** XOR. `a ^ b` ka ek bit theek tab 1 hai jab us jagah `a` aur `b` ke bits alag hon.
- **To ginti `a ^ b` ke 1s ki ginti hai,** aur sabse neecha alag switch `a ^ b` ka sabse neecha 1 hai.
- **`a ^ b = 0` theek tab jab `a = b`.** Yahi -1 wala case hai.

### Brute force

Seedha tareeka 63 bit positions par ek direct loop hai.

```
for each pair a, b:
    count = 0, lowest = -1
    for i = 0 to 62:
        if bit i of a != bit i of b:
            count = count + 1
            if lowest == -1: lowest = i
    print count, lowest
```

Ye saaf taur par sahi hai: ye har switch ko theek ek baar dekhta hai, neeche se, to jo pehla farq milta hai wahi sabse neecha hai. Ye alag lambaai ke codes bhi sambhaalta hai, kyunki ye hamesha bit 62 tak jaata hai, codes jaise bhi dikhein.

Ye kitna dheema hai? Har pair me 63 kadam, to zyada se zyada `10^4 · 63`, kul lagbhag 6.3 · 10^5 kadam. **Is problem ke liye ye kaafi tez hai**, aur yahi hamara `brute.py` hai. Phir bhi hume behtar idea chahiye, kyunki wo 63 kadam ki jagah 2 instructions hai, aur kyunki yahi XOR-aur-ginti wala kadam bade algorithms ke andar aata hai: features ke bitmasks milaana, galti pakadne wale codes, aur agle chapter ke bitmask problems.

Brute force likhne ka ek lalchaata tareeka galat hai. Bit 62 tak jaane ki jagah learner **jab tak `a > 0`** loop chalata hai, har chakkar me `a` aur `b` ko right shift karke. Ye natural lagta hai: "jab tak bits bache hain, chalte raho". `10 12` par ye chalta hai. **Lekin ye galat jawab deta hai!** `5 26` par loop 3 chakkar ke baad ruk jaata hai, jab `a` 0 ho jaata hai, aur bits 3 aur 4 kabhi nahi milaata, jahan `26` me abhi bhi 1s hain. Ye `5 0` ki jagah `3 0` print karta hai. Fix hai jab tak **koi bhi** code me bits bache hon tab tak chalana, ya seedha saari 63 positions par. Seekh: **bits par loop 2 numbers me se lambe wale ko dhakna chahiye, pehle wale ko nahi.**

> **Note:** Jab ek loop 2 numbers par saath chalta hai, us case ko jaancho jahan doosra bahut lamba hai. Ek stop condition jo sirf unme se 1 ko dekhti hai, data girane ka purana tareeka hai.

### Optimal

XOR ka idea poore sawaal ko 2 builtin operations me badal deta hai:

1. **`x = a ^ b`.** Ab `x` me theek har palatne wale switch par 1 hai.
2. **Ginti `x` ka popcount hai,** yaani usme 1 bits ki ginti.
3. **Sabse neecha switch `x` ke trailing zeros ki ginti hai,** agar `x ≠ 0`; warna -1.

Chalo examples par jaanchte hain.

- `10 ^ 12 = 1010 ^ 1100 = 0110 = 6`. `6` me 2 ones hain, aur uska sabse neecha 1 bit 1 par hai. Jawab `2 1`. Sahi.
- `7 ^ 7 = 0`. Koi one nahi: jawab `0 -1`. Sahi.
- `5 ^ 26 = 00101 ^ 11010 = 11111 = 31`. 5 ones, sabse neecha bit 0 par. Jawab `5 0`. Sahi.
- `(2^40 + 2^33) ^ 2^33 = 2^40`. Bit 33 kat jaata hai, kyunki `1 ^ 1 = 0`. 1 one, bit 40 par. Jawab `1 40`. Sahi.

**Ye sahi kyun hai?** XOR bit-bit kaam karta hai, aur 1 bit ke liye `p ^ q` 1 hai jab `p ≠ q` aur 0 jab `p = q`. To `a ^ b` ka bit `i` theek tab 1 hai jab switch `i` palatna hai. 1s ginne se palat gine jaate hain, aur sabse neecha 1 sabse neecha palat hai. Agar koi bit 1 nahi, to `a ^ b = 0`, jo sirf tab hota hai jab har bit mel khaaye, yaani `a = b`.

Dono kadamon ke builtins hain:

- **Popcount:** C++ me `__builtin_popcountll(x)`, Java me `Long.bitCount(x)`, Python me `bin(x).count("1")`.
- **Trailing zeros:** C++ me `__builtin_ctzll(x)`, Java me `Long.numberOfTrailingZeros(x)`. Python me `(x & -x).bit_length() - 1`, kyunki `x & -x` sirf sabse neecha 1 rakhta hai.

Ab wo galat raaste jinhe pakadne ke liye tests bane hain.

Pehla hai **32-bit popcount**. `__builtin_popcount` (bina `ll`) ek `unsigned int` leta hai. Agar tum `long long` do, to C++ chupchaap use neeche ke 32 bits tak kaat deta hai. Code bina warning compile hota hai aur Example 1 paas kar leta hai. **Lekin ye galat jawab deta hai!** Example 2 me `2^62 ^ 0 = 2^62`, aur iske neeche ke 32 bits sab 0 hain, to ginti 1 ki jagah 0 aati hai. Java me bhi yahi jaal hai agar tum `Integer.bitCount((int) x)` likho. Fix: `__builtin_popcountll` aur `Long.bitCount`. **64-bit values ke liye har builtin ko uska 64-bit naam chahiye.**

Doosra hai **barabar wala case bhoolna**. Agar `a = b`, to `x = 0`, aur 0 ke trailing zeros ginna ek dikkat hai. C++ me `__builtin_ctzll(0)` undefined behaviour hai. Java me `Long.numberOfTrailingZeros(0)` defined hai, par 64 lautata hai, to program `0 64` print karta hai, ek switch jo hai hi nahi. Pehle `x == 0` jaancho aur -1 print karo.

Teesra hai **doosre number ki disha ya matlab**. Kuch learners **sabse upar** wala alag bit print karte hain, ya barabar bits ki ginti. Output format phir padho: ye sabse neecha alag switch hai.

Agar tum khud masks banao, jaise brute force me `a & (1 << i)` se, to ek chautha jaal hai: `1 << i` ek `int` shift hai. C++ me `int` ko 32 ya zyada se shift karna undefined hai, aur Java me ye modulo 32 liya jaata hai. **C++ me `1LL << i` aur Java me `1L << i`** likho, taaki shift 64 bits me ho. 64-bit code ko khud shift karna, `(a >> i) & 1`, safe hai, kyunki wahan left side pehle se 64-bit hai.

Kya XOR ke liye signed 64-bit safe hai? Haan. Dono codes `2^63` se neeche hain, to unka sign bit, bit 63, 0 hai, aur `a ^ b` ka sign bit bhi. Result kabhi negative nahi hota.

**C++: XOR, phir 64 bits me 2 builtins.**

```cpp
long long a, b;
cin >> a >> b;
long long x = a ^ b;                       // 1 where the codes differ
int d = __builtin_popcountll(x);           // ll: count all 64 bits
int j = x == 0 ? -1 : __builtin_ctzll(x);  // ctzll(0) is undefined
cout << d << " " << j << "\n";
// A mask you build yourself must be 1LL << i, not 1 << i.
```

**Java: wahi `long` ke saath.**

```java
long a = in.nextLong(), b = in.nextLong();
long x = a ^ b;                                          // 1 where the codes differ
int d = Long.bitCount(x);                                // all 64 bits
int j = x == 0 ? -1 : Long.numberOfTrailingZeros(x);     // it returns 64 for 0
out.append(d).append(' ').append(j).append('\n');
// A mask you build yourself must be 1L << i, not 1 << i.
```

## Code likho

Agar XOR ki tasveer saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya `a`, `b` aur `a ^ b` sab 64-bit hain?
- Kya ginti 64-bit popcount hai (`popcountll`, `Long.bitCount`)?
- Kya barabar wala case, `x == 0`, trailing-zero ginti se pehle sambhala gaya?
- Kya doosra number 0 se ginta hai?
- Kya har pair ki 1 line hai, input ke kram me?

[[code-tabs]]

Saare 5 programs har pair me 1 XOR, 1 popcount aur 1 trailing-zero ginti karte hain. C++, Java aur C signed 64-bit integers use karte hain. JavaScript numbers sirf 2^53 tak exact hain, isliye JavaScript program BigInt use karta hai aur binary text ke 1s ginta hai. Python integers kabhi overflow nahi hote; wo binary text ke 1s ginta hai aur sabse neeche wale ke liye `x & -x` use karta hai. C++ aur Java programs output ko memory me banakar ek baar print karte hain.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain ki XOR switches kaise mark karta hai.

[[visual:flip-count-dry-run]]

`10 12` ke liye XOR `110` hai, 2 ones, sabse neecha bit 1 par. `7 7` ke liye XOR 0 hai, to jawab `0 -1` hai. `5 26` ke liye XOR `11111` hai, 5 ones, sabse neecha bit 0 par.

**Time complexity:** har pair O(1), kul O(q): 1 XOR, 1 popcount aur 1 trailing-zero ginti, aaj ke computers par har ek ek akela machine instruction. Brute force har pair O(63) hai, yahan wo bhi theek hai.

**Space complexity:** output text ke alawa O(1).

Dilchasp observations:

- **XOR bit-bit "barabar nahi" hai.** `a ^ b` har farq ko 1 se mark karta hai.
- **Same bits kat jaate hain.** `1 ^ 1 = 0`, to saanjhe switches gaayab ho jaate hain, upar wale bhi.
- **Hamming distance `popcount(a ^ b)` hai.** 1 line, koi loop nahi.
- **Builtins ke 32-bit aur 64-bit naam hote hain.** `popcount` 32 bits tak kaatta hai; `popcountll` nahi.
- **0 ke trailing zeros ki ginti jawab nahi hai.** C++ me undefined, Java me 64. 0 ko pehle sambhaalo.

Humne kaise test kiya:

- Brute force ne, saari 63 positions milaakar, har chhota test jaancha.
- Wo pairs jo sirf bits 32 se 62 me alag hain, 32-bit popcount pakadte hain.
- `a = b` wale pairs, `0 0` samet, chhoota hua -1 case pakadte hain.
- Wo pairs jinme `a` chhota aur `b` lamba hai, wo loop pakadte hain jo `a` khatam hone par ruk jaata hai.
- 1 se 3 random bits me alag pairs chhote jawabon par ginti jaanchte hain.
- Kinaare ke pairs: `2^63 - 1` ke saath 0 (ginti 63), `2^62` ke saath 0 (sirf top switch), aur wo codes jinke upar ke bits saanjhe hain.

Aam galtiyan:

- 64-bit value par `__builtin_popcount` ya `Integer.bitCount`.
- `a = b` par 64 print karna, ya crash hona.
- Bit loop jo `a` ke top par ruk jaata hai aur `b` ka baaki hissa chhod deta hai.
- 32-bit `int` me `1 << i` se bane masks.
- Sabse neeche ki jagah sabse upar wala alag bit print karna.

Is chapter ke related problems: `lowest-lit-bulb` (`x & -x` aur akeli trailing-zero ginti), `highest-bit-of-ids` (sabse upar ka set bit aur value ko kitne bits chahiye), aur `flip-bit-range-mask` (1 XOR mask se switches ka ek block palatna).

Interview follow-ups:

- **Agar ek list ke saare pairs ki Hamming distances ka jod chahiye?** Saare pairs mat aazmao. Har bit ke liye gino kitne numbers me wo set hai; wo bit total me `ones · zeros` jodta hai. Ye per-bit ginti agle chapter ka topic hai.
- **Builtin ke bina bits kaise gine?** Kernighan ka loop: `while (x) { x &= x - 1; count++; }`. Har chakkar sabse neecha 1 hataata hai, to ye har set bit par ek baar chalta hai.
- **Agar codes 10^5 lambaai ki `0` aur `1` wali strings hon?** Wahi idea: position-position milao, ya unhe 64-bit words me pack karke word-word XOR karo, har word ko popcount se gino.
- **Kaunse codes `a` se theek 1 ki doori par hain?** 63 values `a ^ (1LL << i)`. Bit patterns par search me "padosi" codes aise hi list hote hain.
- **Agar sabse upar wala alag switch bhi chahiye?** Wo `a ^ b` ka sabse upar ka set bit hai: `x ≠ 0` ke liye `63 - __builtin_clzll(x)`.

**Revision card:** ginti `= popcount(a ^ b)` (`__builtin_popcountll`, `Long.bitCount`); sabse neechi `= ctz(a ^ b)` (`__builtin_ctzll`, `Long.numberOfTrailingZeros`), aur -1 jab `a ^ b = 0`; masks `1LL << i` / `1L << i` se; har pair O(1).

**XOR "ye 2 codes kahan alag hain?" ko 1 number me badal deta hai, aur farq ka har sawaal us number ke 1s ka sawaal ban jaata hai: unhe gino, sabse neecha dhoondho, aur har baar 64-bit builtin use karo.**
