## Samasya

**Hume `n` haan/na flags zyada se zyada `M` MB me rakhne hain, jahan 1 MB = 2^20 bytes. Teen plan hain: int array (har flag 4 bytes), byte array (har flag 1 byte) aur bit array (ek byte me 8 flags, to ceil(n / 8) bytes). Har sawaal ke liye order INT, BYTE, BIT me pehla plan print karo jo fit ho, warna NONE.**

```
Input:
4
1000000 256
100000000 256
1000000000 256
10000000000 256

Output:
INT
BYTE
BIT
NONE
```

256 MB matlab 268435456 bytes. `int` ke roop me 10^6 flags ko 4 · 10^6 bytes chahiye: INT fit hai. `int` ke roop me 10^8 flags ko 4 · 10^8 bytes chahiye, bahut zyada, par bytes ke roop me 10^8: BYTE. 10^9 flags ko 10^9 bytes chahiye, bahut zyada, par bits ke roop me 125000000 bytes: BIT. 10^10 flags ko bits ke roop me bhi 1250000000 bytes chahiye: NONE.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padho aur sawaal poochho.

> **Note:** "Kaunsa layout fit hoga?" ek asli design sawaal hai. `int seen[N]` likhne se pehle poochho ki kya `char` ya bitset kaafi hoga, aur har ek kitni memory leta hai. Ye problem us aadat ko hisaab me badal deta hai.

Statement ko tod kar dekho:

- **Flags.** Har flag haan ya na hai, to 1 bit jaankari kaafi hai. Plans me farq sirf itna hai ki kitni jagah barbaad karte hain.
- **INT.** 4n bytes. Sabse aasan code: `int seen[n]`, ya Java me `int[] seen`.
- **BYTE.** n bytes. C++ me `char` ya `bool`, Java me `byte[]` ya `boolean[]`.
- **BIT.** ceil(n / 8) bytes. 8 flags ek byte baant-te hain. Agar n 8 ka multiple nahi, to aakhri byte aadha-adhoora use hota hai, par phir bhi poore byte ki keemat lagti hai.
- **Limit.** L = M · 2^20 bytes. Plan fit hai agar use **zyada se zyada** L bytes chahiye.
- **Order.** Pehle INT, phir BYTE, phir BIT. Jab bhi aasan plan fit ho, wahi jeet-ta hai.

Hal pata nahi, par dhaancha pata hai:

```
pick(n, M) -> INT, BYTE, BIT or NONE
```

### Input ke sawaal

- Kitne sawaal? **1 se 10^4 tak.**
- `n` kitna bada? **1 se 10^10 tak.** Ye 2^31 − 1 = 2147483647 se zyada hai, to `n` khud `int` me nahi aata.
- `M` kitna bada? **1 se 1024 tak.** To L zyada se zyada 1024 · 2^20 = 2^30 = 1073741824 bytes hai.
- Kisi ko 10^10 flags kyun chahiye? Ek classic case sieve hai jo mark karta hai ki kisi seema tak ke kaunse numbers prime hain: har number ka ek flag. 10^8 ya 10^9 ki seema aam hai, aur tab layout hi sab tay karta hai.

### Output ke sawaal

- Har sawaal ka ek word: `INT`, `BYTE`, `BIT` ya `NONE`.
- Kya NONE sach me ho sakta hai? **Haan.** M = 1024 par bhi bit array zyada se zyada 8 · 2^30 = 8589934592 flags rakhta hai, jo 10^10 se kam hai.
- Agar plan ko theek L bytes chahiye to? **Wo fit hai.**
- Agar kai plan fit hon to? **Order me pehla print karo.** n = 10 aur M = 1 par teeno plan aaraam se fit hain, aur jawab INT hai, BIT nahi. Kaam "sabse chhota plan" nahi, balki "sabse aasan plan jo fit ho" hai.

## Hal tak pahuncho

Chalo kuch sawaal haath se karte hain. Pehle M = 256 lo, to L = 268435456.

**Example 1:** `n = 10^6` → INT ko 4000000 bytes chahiye ≤ L → **INT**.

**Kyun ye example?** Ye aam case hai. `int` ke roop me ek million flags sirf lagbhag 4 MB lete hain.

**Example 2:** `n = 67108864` (yani 2^26) → INT ko 4 · 2^26 = 2^28 = L bytes chahiye → **INT**, bilkul limit par.

**Kyun ye example?** M = 256 par ye sabse bada `n` hai jisme INT fit hota hai. Jo program `≤` ki jagah `<` use kare wo yahan BYTE bolta hai.

**Example 3:** `n = 268435456` (2^28) → INT ko 2^30 chahiye, bahut zyada. BYTE ko 2^28 = L → **BYTE**.

**Kyun ye example?** Phir se bilkul seema par, is baar BYTE ki seema.

**Example 4:** `n = 2147483649` (2^31 + 1) → INT aur BYTE bahut bade hain. BIT ko ceil((2^31 + 1) / 8) = 2^28 + 1 bytes chahiye, L se ek byte zyada → **NONE**.

**Kyun ye example?** Agar 8 se bhaag dekar neeche round karo, to 2^28 milta hai, jo fit hai, aur tum BIT print karte ho. Par aakhri flag ko apna byte chahiye. Ye is problem ka sabse lalchane wala galat raasta hai.

**Example 5:** `n = 10^10, M = 1024` → BIT ko 1250000000 bytes chahiye, 2^30 se zyada → **NONE**.

**Kyun ye example?** Ye sabse bada input hai. Dikhata hai ki sabse zyada memory par bhi NONE hota hai, aur yahan har number `int` se bahut upar hai.

Observations:

- Har plan ek khaas `n` tak fit hota hai. INT tab tak fit hai jab tak 4n ≤ L, yani n ≤ L / 4. BYTE jab tak n ≤ L. BIT jab tak ceil(n / 8) ≤ L.
- Ye teen seemayen badhti hain: L / 4 < L < 8L. To jaise `n` badhta hai, jawab INT se BYTE, BIT, NONE ki taraf jaata hai, aur kabhi wapas nahi.
- M = 256 ke liye seemayen 67108864, 268435456 aur 2147483648 flags hain.

Chalo "kabhi wapas nahi" wala daawa theek se jaanchte hain, kyunki code ispar tika hai. Maan lo INT fit nahi, to 4n > L. Kya BIT fail ho sakta hai jabki baad wala, bada n use fit kar de? Nahi: ceil(n / 8) sirf n badhne par badhta hai. Har plan ka size n ke saath badhta hai, to ek baar plan fit hona band ho jaaye, to bade n par kabhi fit nahi hota. Aur kyunki plans sabse mehnge se sabse saste ki taraf try hote hain, jo pehla plan fit hota hai wahi sabse aasan fit hone wala hai.

M = 256 ke liye wahi tasveer number line par:

```
n:   1 ........ 67108864 ........ 268435456 ........ 2147483648 ........ 10^10
     |---- INT ----|------- BYTE ------|-------- BIT --------|---- NONE ----|
```

### Brute force

"Asli" brute force kya hoga? Tum har array allocate karke dekh sakte ho ki program crash hota hai ya nahi. Zaahir hai ye koi tareeka nahi: judge ek run deta hai, aur crash use khatam kar deta hai. Memory program chalne se pehle hisaab se plan karni padti hai.

To hamara brute force sabse safe hisaab hai jo hum soch sakte hain. Har plan ke liye uska size bytes me nikaalo, use exact fraction size / 2^20 se MB me badlo, aur M se tulna karo. BIT ke liye ceil(n / 8) bhi exact fraction se nikaalo. Python ka `Fraction` aur big integers kabhi round nahi karte aur kabhi overflow nahi hote. Har sawaal me kuch kadam, seedha sahi, aur yahi hamara checker hai.

### Optimal

Fractions ki zaroorat nahi. Har size bytes ka whole number hai, aur L bhi whole number hai. To whole numbers ki tulna karte hain:

```
L = M * 1048576
if 4 * n <= L:           INT
else if n <= L:          BYTE
else if (n + 7) / 8 <= L: BIT
else:                    NONE
```

Har sawaal me O(1). Do baatein ise sahi banati hain.

**Baat 1: whole numbers se ceil(n / 8).** C++ aur Java me `n / 8` neeche round karta hai. Upar round karne ke liye pehle 7 jodo. `(n + 7) / 8` kyun chalta hai? n = 8q + r likho, jahan 0 ≤ r ≤ 7.

- Agar r = 0, to n + 7 = 8q + 7, aur (8q + 7) / 8 neeche round hokar q. Sahi: 8q flags ko theek q bytes chahiye.
- Agar r 1 se 7 hai, to n + 7 = 8q + (r + 7), aur r + 7 8 aur 14 ke beech hai. To (n + 7) / 8 neeche round hokar q + 1. Sahi: aakhri r flags ko ek aur byte chahiye.

Ab Example 4 wala lalchane wala galat raasta. Tum BIT ke liye `n / 8 <= L` likhte ho, kyunki "ek byte me 8 flags" division jaisa lagta hai. **Lekin ye galat jawab deta hai!** n = 2147483649 aur M = 256 par ye 268435456 ≤ 268435456 deta hai, sach, aur BIT print karta hai. Asli bit array ko 268435457 bytes chahiye, ek zyada. Floor aur ceil sirf tab alag hain jab n 8 ka multiple nahi, aur sirf seema par, par judge theek wahin test karta hai.

> **Note:** "n cheezon ke liye 8 wale kitne dabbe chahiye?" hamesha ceil(n / 8) hai. Whole-number roop C++ aur Java me (n + 7) / 8 hai. Python me (n + 7) // 8 ya -(-n // 8) likho.

**Baat 2: 64-bit numbers.** n 10^10 ho sakta hai aur 4n 4 · 10^10. Dono `int` se bahut upar hain. C++ me `n` ko `long long` me padho, Java me `long` me. Par sirf `n` ka 64-bit hona kaafi nahi. Har byte count bhi 64-bit hona chahiye.

Galti ki pehli jagah padhna hai. Agar tum `cin` se 10^10 ko `int` me padho, to read fail hota hai. Variable 2147483647 ban jaata hai, stream padhna band kar deti hai, aur baad ka har sawaal kachra padha jaata hai. Java me `Integer.parseInt` iski jagah exception phenkta hai. Dono tarah program kuch calculate karne se pehle hi galat hai.

Ab dekho aadha-saavdhaan program kaise toot-ta hai. Wo `long long n` padhta hai, phir likhta hai `int intBytes = 4 * n;`. Product 64 bit me nikalta hai, par `int` me rakhne par uske aakhri 32 bits hi bachte hain. n = 2^30 aur M = 1 par 4n = 2^32, aur uske aakhri 32 bits saare zero hain. To `intBytes` 0 hai, jo ≤ L hai, aur program 4 GB maangne wale plan ke liye INT print karta hai. Sahi jawab NONE hai: bit array ko bhi 2^27 bytes chahiye, aur L sirf 2^20 hai.

Ye bug isliye khatarnaak hai kyunki ye har test par nahi dikhta. Sabse bada input lo, n = 10^10 aur M = 1024. 32 bits me kaatne par 4n 1345294336 ban jaata hai aur n 1410065408. Dono abhi bhi L = 1073741824 se upar hain, to INT aur BYTE reject hote hain, jaisa hona chahiye. Bit count 1250000000 bina badle `int` me aata hai aur L se upar bhi hai. To buggy program NONE print karta hai, jo kismat se sahi hai. Sirf kuch n values chhote remainder par girti hain. Sirf "sabse bade input" wala test set is bug ko jaane deta, isiliye hum jaan-boojh kar n = 2^30 test karte hain.

> **Note:** Value utni hi chaudi hai jitna sabse sankara variable jisse wo guzarti hai. Har us variable ka type jaancho jo byte count rakhta hai, sirf pehle ka nahi.

**Ek saaf nazariya: n ki teen seemaon se tulna.** Har jaanch ko sirf `n` ki jaanch me badal sakte hain.

- 4n ≤ L wahi hai jo n ≤ L / 4. L = M · 2^20 4 ka multiple hai, to L / 4 whole number hai aur kuch nahi khota.
- ceil(n / 8) ≤ L wahi hai jo n ≤ 8L. Kyun? Agar n ≤ 8L, to n / 8 ≤ L, aur kyunki L whole number hai, n / 8 ko upar round karna L ko paar nahi kar sakta. Agar n > 8L, to n / 8 > L, aur ceil(n / 8) ≥ n / 8 > L.

To poora problem ye hai:

```
if n <= L / 4:   INT
else if n <= L:  BYTE
else if n <= 8L: BIT
else:            NONE
```

Chalo ise M = 256 wale examples par jaanchte hain, jahan L / 4 = 67108864, L = 268435456 aur 8L = 2147483648. Example 2 me n = 67108864 = L / 4: INT. Example 3 me n = 268435456 = L: BYTE. Example 4 me n = 2147483649, 8L se ek zyada: NONE. Seemayen byte counts wale hi jawab deti hain, jaisa proof kehta hai.

Ye roop ceil ko poori tarah hata deta hai, jo jaal se bachne ka accha tareeka hai. Reference code phir bhi byte counts use karta hai, kyunki wo batate hain ki har plan ki keemat kya hai, aur yahi is problem ka sabak hai.

**Bit array asal me kaise rakha jaata hai?** Flag i byte i / 8 me, bit position i % 8 par rehta hai. Set karne ke liye: `a[i >> 3] |= 1 << (i & 7)`. Jaanchne ke liye: `(a[i >> 3] >> (i & 7)) & 1`. Ise haath se kam hi likhte ho:

- C++ me `bitset<N>` (N compile karte waqt fix) aur `vector<bool>` hai, jo ek byte me 8 flags bharta hai.
- Java me `java.util.BitSet` hai. Ye bits ko `long` ke array me rakhta hai, to ceil(n / 64) · 8 bytes use karta hai: hamare BIT plan se 7 bytes tak zyada, jo yahan matter nahi karta.
- Java ka `boolean[]` har flag 1 byte use karta hai, to ye hamara BYTE plan hai, BIT nahi.

Hamesha BIT kyun nahi, jab wo sabse chhota hai? Kyunki har read ya write ko ek shift aur ek mask chahiye, to ye thoda dheema hai, aur code padhna mushkil hai. "Sabse aasan plan jo fit ho" asli code aise hi likha jaata hai: jo memory hai use kharch karo, memory tabhi bachao jab zaroori ho.

## Code likho

Pehle sanity checks:

- Kya `n`, `M`, limit aur **har** byte count 64-bit (`long long`, `long`) hai?
- Kya limit C++ me `M * (1LL << 20)` ya Java me `M * (1L << 20)` hai?
- Kya bit plan `(n + 7) / 8` hai, `n / 8` nahi?
- Kya teeno tulna `<=` hain?
- Kya plans order INT, BYTE, BIT me try hote hain?
- Kya output ek string me bana aur ek baar print hua? 10^4 tak lines ho sakti hain, jo zyada nahi, par acchi aadat hai.
- JavaScript me 4n ≤ 4 · 10^10 2^53 se neeche hai, to `Number` exact hai; `Math.ceil(n / 8)` bhi exact hai, kyunki is size ke `Number` ko 8 se bhaag dena kabhi round nahi karta.

[[code-tabs]]

> **Note:** C++ aur Java code line by line ek jaisa hai. Sirf 64-bit type alag hai: C++ me `long long`, Java me `long`.

## Jaancho aur seekho

Chalo code ko pehle sample par chalate hain aur limit aur teeno sizes dekhte hain. Saare 4 sawaalon me limit ek hi hai, 268435456 bytes, to dekho kaise teeno sizes ek-ek karke use paar karte hain jab n har baar 10 guna badhta hai.

[[visual:flag-plan-dry-run]]

**Time complexity (samay):** har sawaal O(1), kul O(t).

**Space complexity:** output ke alawa O(1). Hum koi array banate hi nahi.

Kuch limits ke liye teeno seemayen:

```
M      INT up to     BYTE up to     BIT up to
1         262144        1048576        8388608
256     67108864      268435456     2147483648
1024   268435456     1073741824     8589934592
```

Chalo Example 4 ko bhi waise chalate hain jaise code karta hai. Limit 268435456 hai. Sizes hain INT ke liye 8589934596, BYTE ke liye 2147483649 aur BIT ke liye 268435457. Pehle do limit se bahut upar hain, aur teesra theek 1 byte upar. To teeno jaanch fail hoti hain, aur jawab NONE hai.

Dilchasp observations:

- **Bit array int array se 32 guna chhota hai.** Haan/na data ke liye `int` apne 32 me se 31 bits barbaad karta hai.
- **Memory ki seemayen powers of two hain.** 1 MB = 2^20 ke saath yahan har seema M guna ek power of two hai. Isse acche test cases likhna aasan hai.
- **Jawab sirf 3 baar badalta hai.** Fixed M ke liye jab n 1 se 10^10 tak jaata hai, jawab INT, phir BYTE, phir BIT, phir NONE hai. Saari mushkil 3 seemaon par hai, to tests bhi wahin hain.
- **Memory ginna ginti hai.** Yahan koi program kuch allocate nahi karta. Hunar hisaab hai, array likhne se pehle.

Humne kaise test kiya:

- Brute force ne har sawaal exact fractions se jaancha.
- Kai M ke liye n theek L / 4, L aur 8L par, aur har ek se ek aage.
- n = 8L + 1 se 8L + 7, jahan floor aur ceil alag hain.
- 10^10 ke paas n aur n = 2^30, 32-bit byte counts pakadne ke liye.

Aam galtiyan:

- (n + 7) / 8 ki jagah n / 8 use karna.
- 64 bit me nikaalne ke baad byte count `int` me rakhna.
- `≤` ki jagah `<` use karna.
- `n` ko `int` me padhna.

Is chapter ke related sawaal: `grid-memory-check` (ek array ka byte count) aur `max-elements-in-limit` (sabse bada array jo fit ho).

Interview follow-ups:

- **Agar har flag ki 2 nahi, 3 states hon?** Tab 1 bit kaafi nahi. Har value 2 bits se 4 states milti hain, to ek byte me 4 values: ceil(n / 4) bytes. Ek tight trick 3 states wali 5 values ek byte me bharti hai, kyunki 3^5 = 243 ≤ 256.
- **`vector<bool>` kaunsa plan use karta hai?** BIT: ek byte me 8 flags. `vector<char>` BYTE hai, aur `vector<int>` INT.
- **256 MB me 10^9 tak ka prime sieve.** `int` ke roop me 4 · 10^9 bytes chahiye, lagbhag 4 GB. Bytes ke roop me 10^9, lagbhag 1 GB. Bits ke roop me 125000000 bytes, lagbhag 119 MB, aur fit hai. Ye theek sample ka n = 10^9, M = 256 wala BIT jawab hai. Sirf odd numbers rakho to ye phir aadha hokar lagbhag 60 MB.
- **Agar "haan" flags ki ginti bhi chahiye to?** Ek extra 64-bit counter rakho. 8 bytes zyada se yahan koi jawab nahi badalta.
- **Agar judge 1 MB ko 10^6 bytes gine to?** Tab L = M · 10^6. Tareeka bilkul nahi badalta; sirf constant badalta hai. L / 4 abhi bhi whole number hai, kyunki 10^6 4 ka multiple hai.
- **M = 256 par har plan ke liye n kitna bada ho sakta hai?** Table se padho: 67108864, 268435456 aur 2147483648 flags.

**Revision card:** L = M · 2^20; INT agar 4n ≤ L, BYTE agar n ≤ L, BIT agar (n + 7) / 8 ≤ L, warna NONE; har byte count 64-bit me.

**Jo memory hai use aasan code par kharch karo. Bits tabhi bharo jab aasan plan fit na ho, aur aakhri adhoore byte ko gino.**
