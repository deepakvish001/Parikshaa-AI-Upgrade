## Samasya

**Ek register me `n` card numbers increasing order me hain. Har poochhe gaye number `x` ke liye bataya gaya doubling search chalao (lines 1, 2, 4, 8, ... par chhalaang jab tak kam se kam `x` ka number na mile, phir aakhri gap par plain binary search) aur wo line print karo jo ye dhoondhta hai (ya -1) aur kitni lines ise dekhni padi.**

```
Input:
10 3
4 9 15 22 30 41 57 63 78 90
41 4 2

Output:
6 5
1 2
-1 2
```

41 ke liye chhalaangein lines 1, 2, 4 aur 8 dekhti hain, jinme 4, 9, 22 aur 63 hain. 63 kam se kam 41 hai, to chhalaangein rukti hain. Gap lines 5 se 8 hai, aur plain search ka pehla beech, line 6, 41 rakhta hai. Ye 4 + 1 = 5 looks hain. 4 ke liye line 1 me pehle se 4 hai, to chhalaangein turant rukti hain aur gap akeli line 1 hai, jo doosri baar dekhi jaati hai: 2 looks.

## Samasya samjho

Turant code par mat koodo. Ye problem hume koi search banane ko nahi kehti. Ye hume ek search thamaati hai, aur kehti hai ki **use theek waisa chalao aur gino**. To kaam hai procedure ka har kadam samajhna, khaaskar sire.

Procedure ke 2 hisse hain.

**Part 1, chhalaangein.** `p` 1 se shuru hota hai. Jab tak `p` asli line hai (`p <= n`), Ramu line `p` dekhta hai. Agar `a[p] >= x`, to wo rukta hai. Warna `p` dugna hota hai. To wo lines 1, 2, 4, 8, ... dekhta hai, aur ye hissa 2 me se 1 tareeke se khatam hota hai:

- wo ek line `p` par **ruka** jahan `a[p] >= x`, use dekhne ke baad, ya
- `p` **`n` se bada** ho gaya, aur wo aakhri `p` kabhi dekha nahi gaya.

**Part 2, gap.** Wo lines `lo = p / 2 + 1` se `hi = min(p, n)` tak lesson ke plain binary search se dhoondhta hai. Ye gap kyun? Line `p / 2` pichhli chhalaang thi, aur uska number `x` se neeche tha (warna wo wahin ruk jaata). Line `p` pehli chhalaang hai jo kam se kam `x` thi, ya ant ke paar pehli chhalaang. To agar `x` kahin hai, to wo line `p / 2` ke strictly baad aur zyada se zyada line `p` par hai, aur line `n` ke baad kabhi nahi.

Wo details jo output tay karti hain:

- **Kisi line ka har check 1 look hai,** kisi bhi hisse me.
- **Ek line do baar dekhi ja sakti hai.** Jis line par part 1 ruka wo gap ke andar hai, aur part 2 use phir dekh sakta hai. Wo phir gini jaati hai.
- **`/` neeche round karta hai.** Jab `p = 1`, to gap `1 / 2 + 1 = 0 + 1 = 1` se shuru hota hai.
- **`hi = min(p, n)`.** Jab part 1 ant ke paar chala gaya, `p` lagbhag `2n` tak ho sakta hai, par lines sirf `n` hain.
- **Gap khaali ho sakta hai.** Tab part 2 koi look nahi karta, aur `pos` -1 rehta hai.
- **Jawab 2 numbers hai:** position (1-based, ya -1) aur looks.

Hal ka dhaancha, hal jaanne se pehle:

```
read the register -> for every asked x: part 1 (jumps, count), part 2 (plain search on the gap, count) -> print pos, looks
```

> **Note:** "Is procedure ko follow karo" wale problem me procedure hi specification hai. Use behtar mat banao (jaise, `a[p] == x` par part 1 rok kar). Ek tez idea jo looks ki alag ginti print kare wo galat jawab hai.

### Input ke baare me sawaal

- Kitni lines? **1 se 5 · 10^4 tak.**
- Kitne poochhe gaye numbers? **1 se 5 · 10^4 tak.**
- Kya card numbers sorted hain? **Haan, strictly increasing.** Koi 2 lines ek number share nahi karti.
- Numbers kitne bade? **1 se 10^9 tak.** `int` unhe rakhta hai.
- Kya `x` har card se neeche ya har card se upar ho sakta hai? **Haan, dono.**

### Output ke baare me sawaal

- Kitni lines? **Theek `q`.**
- Kya position unique hai? **Haan.** Numbers alag hain, to agar procedure `x` dhoondhta hai, to wo sirf 1 line par hai.
- Looks ki ginti kitni badi ho sakti hai? **Zyada se zyada 31** `n = 5 · 10^4` ke liye. Part 1 zyada se zyada 16 looks karta hai (lines 1, 2, 4, ..., 32768), aur gap ka search zyada se zyada 15.

Chhote sawaal, par har ek code badalta hai: part 1 me `>=`, part 2 me `min(p, n)`, aur same line ke doosre look ko ginna.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain. Hamara register `4 9 15 22 30 41 57 63 78 90` hai, `n = 10`.

**Example 1:** `x = 41` → `6 5`.

**Kyun ye example?** Part 1 4 chhalaangein lagaata hai aur aisi line par rukta hai jo `x` nahi hai, aur part 2 `x` ko gap ke beech me dhoondhta hai. Ye dono hisson ko asli kaam karte dikhata hai.

**Example 2:** `x = 4` → `1 2`, aur `x = 2` → `-1 2`.

**Kyun ye example?** Part 1 apne sabse pehle look, `p = 1`, par rukta hai, to gap `1 / 2 + 1 = 1` se 1 hai, akeli line 1. Line 1 do baar dekhi jaati hai. 2 ke liye wahi 2 looks kuch nahi dhoondhte.

**Example 3:** `x = 100` → `-1 6`.

**Kyun ye example?** `x` har card se upar hai. Part 1 lines 1, 2, 4 aur 8 dekhta hai, phir `p = 16` ant ke paar hai, to wo bina look ke rukta hai. Gap lines 9 se `min(16, 10) = 10` hai. `min` ke bina search lines 11 se 16 me chala jaata, jo maujood hi nahi.

Chalo index 0 se shuru karte hain aur Example 1, `x = 41`, chalaate hain, har look likhte hue:

- look 1: line 1 me 4 hai. `4 >= 41`? Nahi. `p = 2`.
- look 2: line 2 me 9 hai. Nahi. `p = 4`.
- look 3: line 4 me 22 hai. Nahi. `p = 8`.
- look 4: line 8 me 63 hai. `63 >= 41`? **Haan, ruko.**
- gap: `lo = 8 / 2 + 1 = 5`, `hi = min(8, 10) = 8`.
- look 5: `mid = 5 + (8 - 5) / 2 = 6`, line 6 me 41 hai. **Mil gaya.**

`6 5` print karo.

Example 3, `x = 100`:

- looks 1 se 4: lines 1, 2, 4, 8 me 4, 9, 22, 63 hain, sab 100 se neeche. `p = 16`.
- `16 <= 10`? Nahi, part 1 line 16 ke look ke bina khatam hota hai.
- gap: `lo = 16 / 2 + 1 = 9`, `hi = min(16, 10) = 10`.
- look 5: `mid = 9`, line 9 me 78 `< 100` hai, to `lo = 10`.
- look 6: `mid = 10`, line 10 me 90 `< 100` hai, to `lo = 11`.
- `lo = 11 > hi = 10`: ruko. `-1 6` print karo.

Observations:

- **Part 1 lagbhag `log2(position of x)` lines dekhta hai,** `log2 n` nahi. Agar `x` line 5 par hai, to wo 1, 2, 4, 8 par koodta hai aur rukta hai: 4 looks, `n` chahe jo ho.
- **Aakhri chhalaang ke baad ke gap me zyada se zyada `p / 2` lines hain,** aur `p / 2` `x` ki position se neeche hai (ya `n` se neeche). To part 2 bhi lagbhag `log2(position)` looks hai.
- **Doubling search ka yahi matlab hai:** jab chahe gaye numbers bahut bade register ke upar ke paas hon, to ye beech se shuru karne se sasta hai.
- **Part 1 khud ek "first true" search hai, chhalaangon se kiya hua.** Ye 2 ki wo pehli power dhoondhta hai jahan `a[p] >= x`. Phir part 2 gap me kaam poora karta hai.

### Brute force

Koi "dheema par seedha" jawab nahi jo same looks de, kyunki looks isi procedure ke hain. Sabse seedha sahi program khud procedure hai, jitna saaf ho sake utna likha hua. Hamara `brute.py` ise doosre tareeke se likhta hai, taaki 2 alag programs ko sahmat hona pade:

```
probes = []                       // the lines part 1 looks at
p = 1
while p <= n:
    probes.append(p)
    if a[p] >= x: break
    p = p * 2
(pos, c) = plainSearch(p / 2 + 1, min(p, n), x)   // recursive, returns (position, looks)
print pos, len(probes) + c
```

Recursive `plainSearch` beech check karta hai, match par `(mid, 1)` lautaata hai, aur warna khud ko left ya right aadhe par bulaata hai aur 1 jodta hai. Ye lesson ka plain search hai, loop ki jagah recursion se likha hua.

Procedure kitna tez hai? Har poochha gaya number zyada se zyada 31 looks leta hai, to `5 · 10^4` numbers `2 · 10^6` se kam looks lete hain. Python bhi ek second se kaafi pehle khatam kar deta hai. Yahan khatra speed nahi, **bilkul theek hona** hai.

### Optimal

Optimal hal 2 loops aur 1 counter wala dhyaan se kiya simulation hai. Part 2 lesson ka **plain-search template** 1-based lines par use karta hai.

```
looks = 0
p = 1
while p <= n:
    looks = looks + 1
    if a[p] >= x: break
    p = p * 2
lo = p / 2 + 1, hi = min(p, n), pos = -1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    looks = looks + 1
    if a[mid] == x: pos = mid, break
    if a[mid] < x: lo = mid + 1
    else:          hi = mid - 1
print pos, looks
```

**Ye sahi kyun hai?** Ye statement ka procedure line dar line hai: wahi loop condition `p <= n`, wahi rukne ka test `a[p] >= x`, wahi gap aur wahi plain search, aur `looks` theek wahin 1 badhta hai jahan statement ek line check karta hai. Hamare code me register 0-based store hai, to line `p` `a[p - 1]` hai; bas yahi badlaav hai, aur ye ginti ko nahi chhoota.

Ye dekhna bhi faayde ka hai ki procedure khud ek sahi search kyun hai, taaki `-1` jawab samajh aayen. Agar part 1 `p` par ruka, to `a[p / 2] < x` (pichhli chhalaang nahi ruki) aur `a[p] >= x`. Kyunki numbers badhte hain, `x` sirf lines `p / 2 + 1` se `p` par ho sakta hai. Agar part 1 ant ke paar chala gaya, to har chhalaang `x` se neeche thi, to `x` sirf line `p / 2` ke baad ho sakta hai, aur `n` ke baad koi line nahi. Dono tarah plain search har wo line dhakta hai jahan `x` ho sakta hai, to agar wo -1 kehta hai, to `x` register par nahi hai.

Ab lalchaane wale galat raaste.

Pehla hai **chhalaangein sirf `a[p] > x` par rokna**. Ye nuksaan-rahit lagta hai: "agar `a[p] == x` to waise bhi mil gaya". Par procedure wahan nahi rukta, wo koodta rehta hai. Example 2, `x = 4`, par: line 1 me 4 hai, `4 > 4` false hai, to `p` 2 ban jaata hai. Line 2 me 9 hai, jo use rokta hai. Ab gap `2 / 2 + 1 = 2` se 2 hai, akeli line 2, aur usme 4 nahi. Program `-1 3` print karta hai. **Lekin ye galat jawab hai!** `x` line 1 par tha. Seekh: gap is vaade par bana hai ki "pichhli chhalaang `x` se neeche thi". `>` ke saath pichhli chhalaang `x` ke barabar ho sakti hai, aur vaada toot jaata hai.

Doosra galat raasta hai **`min` bhool jaana**. `hi = p` ke saath Example 3 lines 9 se 16 search karta hai. Search line 10 ke paar right jaata hai, aur C++ me array ke bahar ki memory padhta hai, jabki Java `ArrayIndexOutOfBoundsException` phenkta hai. Aakhri card se upar ka koi bhi number ise chhed deta hai. `n = 10` ke saath gap 9 se 16 ka pehla beech line 12 hai, jo maujood nahi. `n = 8` ke saath, jo 2 ki power hai, `p` 16 par khatam hota hai aur gap 9 se 16 poora register ke bahar hai.

Teesra galat raasta hai **part 2 line 1 se dobara shuru karna**. Position sahi aati hai, kyunki lines 1 se `p` me abhi bhi `x` hai agar wo maujood hai. Par gap procedure wale se bada hai, to looks ki ginti alag hai. Example 1 par lines 1 se 8 ka search line 4, phir 6 dekhta hai: 5 ki jagah 6 looks. Yahi **part 1 chhodne** aur saari `n` lines search karne ke saath hai: sahi position, alag looks. Jab problem kadamon ki ginti maange, to ginti jawab ka hissa hai.

> **Note:** Doubling search ko **exponential search** bhi kehte hain. Iska kharcha `log2 n` ki jagah lagbhag `2 · log2(pos)` looks hai, jahan `pos` `x` ki position hai. Ye us sorted list ko search karne ka standard tareeka hai jiski lambai tumhe pata nahi, ya jo list bahut badi ho jabki jawab shuruaat ke paas baithe hon.

**C++: 1 poochha gaya number.**

```cpp
int looks = 0;
int p = 1;
while (p <= n) {
    looks++;
    if (a[p - 1] >= x) break;
    p *= 2;
}
int lo = p / 2 + 1, hi = min(p, n);
int pos = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    looks++;
    if (a[mid - 1] == x) { pos = mid; break; }
    if (a[mid - 1] < x) lo = mid + 1;
    else hi = mid - 1;
}
out += to_string(pos) + " " + to_string(looks) + "\n";
```

**Java: wahi.**

```java
int looks = 0;
int p = 1;
while (p <= n) {
    looks++;
    if (a[p - 1] >= x) break;
    p *= 2;
}
int lo = p / 2 + 1, hi = Math.min(p, n);
int pos = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    looks++;
    if (a[mid - 1] == x) { pos = mid; break; }
    if (a[mid - 1] < x) lo = mid + 1;
    else hi = mid - 1;
}
out.append(pos).append(' ').append(looks).append('\n');
```

`p` kabhi `2n` se upar nahi jaata, jo zyada se zyada `10^5` hai, to yahan `p *= 2` `int` ko overflow nahi kar sakta. `n` 10^18 tak hota to `p`, `lo`, `hi` aur `mid` ke liye `long` chahiye hota.

## Code likho

Agar haath ki chaalein saaf hain, to code chhota hai. Pehle sanity checks:

- Kya part 1 jab tak `p <= n` chalta hai, look karta hai (ginta hai), aur uske baad hi test karta hai?
- Kya rukne ka test `a[p] >= x` hai, `>=` ke saath?
- Kya gap `p / 2 + 1` se `min(p, n)` hai, integer division ke saath?
- Kya part 2 har comparison se pehle ek look ginta hai, us line ke liye bhi jo part 1 dekh chuka?
- Kya khaali gap (`lo > hi`) `pos = -1` chhodta hai aur koi look nahi jodta?
- Kya array 0-based ho to line `p` `a[p - 1]` padhi jaati hai?

[[code-tabs]]

Saare 5 programs har poochhe gaye number ke liye 1 counter ke saath 2 hisse simulate karte hain aur position aur ginti print karte hain. C++ `ios::sync_with_stdio(false)` use karta hai, Java `In` class se padhta hai aur 1 `StringBuilder` print karta hai, aur Python har token ek baar me padhta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur har look ginte hain.

[[visual:doubling-dry-run]]

41 ke liye chhalaangein lines 1, 2, 4 aur 8 dekhti hain, aur gap ka pehla beech, line 6, jawab hai: 5 looks. 4 ke liye chhalaangein line 1 par rukti hain aur gap line 1 phir dekhta hai: 2 looks. 2 ke liye wahi 2 looks kuch nahi dhoondhte.

**Time complexity:** O((n + q) · log n). Padhna O(n + q) hai. Har poochha gaya number zyada se zyada lagbhag `2 · log2 n` looks leta hai, `n = 5 · 10^4` ke liye zyada se zyada 31, aur kam jab `x` upar ke paas ho.

**Space complexity:** register ke liye O(n).

Dilchasp observations:

- **Doubling range dhoondhti hai, plain search line.** Part 1 2 ki powers par mota first true hai, part 2 1 gap ke andar baareek search.
- **Kharcha is par depend karta hai ki `x` kahan hai, `n` par nahi.** Line 5 par ye das lakh lines ke register me bhi mutthi bhar looks hai.
- **Gap ke peeche invariant hai "pichhli chhalaang `x` se neeche thi".** Isiliye rukne ka test `>=` hona chahiye.
- **Har range ko asli list tak clamp karo.** Doubling design se hi aage nikal jaati hai.
- **Kadamon ki ginti ek output hai.** Procedure me koi bhi badlaav, "smart" wala bhi, use badal deta hai.

Humne ise kaise test kiya:

- Brute force, probe list aur recursive search se likha wahi procedure, ne har chhota test check kiya.
- Theek lines 1, 2, 4, 8, ... par baithe numbers strict `>` wale rukne ko pakadte hain.
- Aakhri card se upar ke numbers, `n` 2 ki power ho ya na ho, gayab `min(p, n)` ko pakadte hain.
- Lambe register ke upar ke paas ke numbers us search ko pakadte hain jo gap ko nazarandaaz kare ya chhalaangein chhod de.
- 1 line ke registers khaali gap aur akeli line 1 wala gap check karte hain.

Aam galtiyan:

- Chhalaangein `>=` ki jagah `>` par rokna.
- `min(p, n)` ke bina `hi = p` use karna.
- Part 2 line 1 se, ya `p / 2 + 1` ki jagah `p / 2` se shuru karna.
- Jis line par part 1 ruka uske doosre look ko na ginna.
- `p > n` wali chhalaang ko look ginna, jabki koi line check nahi hui.
- `a[p] == x` par part 1 jaldi rokna aur part 2 chhod dena.

Is chapter ke related problems: `last-affordable-day` (sorted list par last true, wahi boundary jise part 1 gherta hai), `first-and-last-roll-call` (repeats ke saath first aur last true), aur `rotation-count-of-roster` (ghumaayi list par first true).

Interview follow-ups:

- **Dugna kyun, teen guna kyun nahi?** Koi bhi factor chalta hai. Dugna karne se gap zyada se zyada utna bada rehta hai jitna hissa paar ho chuka, aur ginti aasan rehti hai: `log2` chhalaangein, phir gap ka `log2`.
- **Aisi sorted list kaise search karoge jiski lambai pata nahi?** Theek aise hi: 1, 2, 4, ... koodo jab tak kam se kam `x` ki value ya end marker na mile, phir aakhri gap search karo.
- **Agar exact match ki jagah kam se kam `x` wale number ki pehli line chahiye to?** Part 2 ke plain search ko `a[mid] >= x` par first-true template se badal do.
- **Kya tum saabit kar sakte ho ki looks zyada se zyada lagbhag `2 · log2 n` hain?** Part 1 zyada se zyada `floor(log2 n) + 1` looks karta hai. Gap me zyada se zyada `p / 2 ≤ n` lines hain, to plain search zyada se zyada `floor(log2 n) + 1` aur karta hai.
- **Plain search kab behtar hai?** Jab `x` aksar ant ke paas ho: tab doubling ki extra chhalaangein jitna bachaati hain usse zyada kharch karti hain.

**Revision card:** chhalaangein `p = 1, 2, 4, ...` jab tak `p <= n`, look, `a[p] >= x` par ruko; `p / 2 + 1 .. min(p, n)` par plain search; har look gino; `O(log pos)`.

**Jab problem tumhe ek procedure thamaaye, to procedure hi answer key hai: use theek waisa chalao, har range clamp karo, aur uska har kadam gino.**
