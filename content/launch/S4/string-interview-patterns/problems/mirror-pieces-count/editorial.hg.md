## Samasya

**`n` bangles ki ek row `n` lowercase colour letters ke roop me di hai. Mirror pieces gino: lagataar bangles ke wo runs jo dono sire se ek jaisa padhe jaate hain. Alag jagah ke pieces alag gine jaate hain, chahe wo ek jaise dikhein.**

```
Input:
6
tattoo

Output:
9
```

6 akeli bangles 6 mirror pieces hain. Phir `tat` (index 0 se 2), `tt` (index 2 se 3) aur `oo` (index 4 se 5) dono taraf se ek jaise padhe jaate hain. Ye `6 + 3 = 9` hai. Koi aur piece aisa nahi karta: `atta` ke liye index 1 se 4 `a t t a` hona chahiye, par wo `a t t o` hai.

## Samasya samjho

Code par seedhe mat koodo. Ginti wali samasya 1 sawaal par tikti ya girti hai: **ginne ki 1 cheez theek kya hai?** Ise pakka karte hain.

- **Piece** **lagataar** bangles ka run hai: kisi `i ≤ j` ke liye `s[i], s[i + 1], ..., s[j]`. Uska naam uski 2 positions `(i, j)` se hai, uske letters se nahi.
- Piece **mirror** hai jab wo left se right aur right se left ek jaisa padha jaaye. Akeli bangle hamesha mirror hai.
- Hum **mirror pieces ko position ke hisaab se** ginte hain. `aaaa` me piece `aa` `(0, 1)`, `(1, 2)` aur `(2, 3)` par hai, aur wo 3 pieces hain, 1 nahi. Isliye `aaaa` me `4 + 3 + 2 + 1 = 10` mirror pieces hain.
- Hum **1 number** print karte hain: ginti.

> **Note:** Interview me hamesha poochho "alag jagah ke ek jaise dikhne wale pieces ek baar gine jaayein ya kai baar?" Position se ginna aur alag pieces ginna alag samasyaayein hain, alag hal ke saath. Yahan position se hai; alag wala version is chapter ki samasya `distinct-mirror-words` hai.

Hal jaanne se pehle hum uski shakal jaante hain:

```
read n and s -> visit the mirror pieces in some clever order, adding 1 for each -> print the total
```

### Input ke baare me sawaal

- Kitni bangles? **1 se 5000 tak.** Row kabhi khaali nahi hoti.
- Kaun se characters? **Sirf `a` se `z`.** Spaces nahi, isliye row 1 token hai.
- Kya saari bangles ek hi rang ki ho sakti hain? **Haan.** Tab har piece mirror hai, aur ginti sabse badi ho sakne wali hai.
- Kya 1 se lamba koi mirror piece na ho, aisa ho sakta hai? **Haan,** jaise `xyz`. Tab ginti theek `n` hai.

### Output ke baare me sawaal

- Sabse chhota jawab kya hai? **`n`.** Har akeli bangle ginti hai, isliye jawab kabhi 0 nahi.
- Sabse bada jawab kya hai? Pehle saare pieces gino, mirror ho ya na ho. Index `i` se shuru hone wala piece `i`, `i + 1`, ..., `n - 1` par khatam ho sakta hai: ye `n - i` vikalp hain. Saare starts par jodne se `n + (n - 1) + ... + 1 = n(n + 1) / 2` pieces milte hain, isliye mirror pieces zyada se zyada itne hain. `n = 5000` ke liye ye `5000 · 5001 / 2 = 12502500` hai.
- **Kya ye `int` me aata hai?** Haan: `12502500` `2^31 - 1 = 2147483647` se bahut neeche hai. Isliye in limits par 64 bits ki zaroorat nahi. Phir bhi hum total ke liye C++ me `long long` aur Java me `long` lete hain: iska koi kharcha nahi, aur tab wahi code `n = 10^5` par bhi safe hoga, jahan ginti `5 · 10^9` tak pahunch sakti hai, jo `int` me **nahi** aati.

`n ≤ 5000` ke saath O(n²) idea lagbhag `2.5 · 10^7` steps karta hai, jo fast hai. O(n³) idea `10^10` tak karta hai, jo nahi. Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Kuch rows haath se ginte hain.

**Example 1:** `tattoo` → `9`.

**Kyun ye example?** Isme dono tarah ke mirror pieces hain: `tat` ki length odd hai, beech letter `a` ke saath, aur `tt` aur `oo` ki length even hai, beech ek gap. Jo solution sirf beech ke letters se badhta hai wo `6 + 1 = 7` ginta hai.

**Example 2:** `aaaa` → `10`.

**Kyun ye example?** Har piece mirror hai, aur ek jaise dikhne wale pieces kai jagah hain. Ye alag pieces ginna pakadta hai (wo 4 deta hai: `a`, `aa`, `aaa`, `aaaa`), aur ye sabse slow input ki shakal hai.

**Example 3:** `xyz` → `3`.

**Kyun ye example?** Sirf akeli bangles ginti hain. Ye us solution ko pakadta hai jo unhe bhool jaata hai: aisa solution 0 print karta hai.

**Example 4:** `abba` → `6`.

**Kyun ye example?** 6 pieces `a`, `b`, `b`, `a`, `bb` aur `abba` hain. Dono lambe pieces ka beech ek hi hai, 2 `b` letters ke beech ka gap. Ye dikhata hai ki 1 beech kai mirror pieces de sakta hai, ek ke andar ek.

Index 0 se shuru karke Example 1 haath se ginte hain. Row `t a t t o o` hai, indexes 0 se 5. Har mirror piece ka ek **beech** hota hai: odd length me ek letter, even length me 2 letters ke beech ka gap. Beech ko left se right dekho, aur har ek se bahar badhte raho jab tak 2 naye sire ke letters milte hain:

- Letter 0 (`t`): `t` mirror hai. Index -1 par letter nahi, to ruk jaata hai. **1 piece.**
- Gap 0|1 (`t`, `a`): alag. **0 pieces.**
- Letter 1 (`a`): `a`. Badhao: index 0 `t` hai aur index 2 `t`, barabar, to `tat`. Badhao: index -1 nahi. **2 pieces.**
- Gap 1|2 (`a`, `t`): alag. **0.**
- Letter 2 (`t`): `t`. Badhao: `a` aur `t` alag. **1.**
- Gap 2|3 (`t`, `t`): barabar, `tt`. Badhao: `a` aur `o` alag. **1.**
- Letter 3 (`t`): `t`. Badhao: `t` aur `o` alag. **1.**
- Gap 3|4 (`t`, `o`): alag. **0.**
- Letter 4 (`o`): `o`. Badhao: `t` aur `o` alag. **1.**
- Gap 4|5 (`o`, `o`): barabar, `oo`. Badhao: `t` aur kuch nahi (index 6 hai hi nahi). **1.**
- Letter 5 (`o`): `o`. Index 6 nahi. **1.**

Total: `1 + 0 + 2 + 0 + 1 + 1 + 1 + 0 + 1 + 1 + 1 = 9`.

Observations:

- **Har mirror piece ka theek 1 beech hota hai.** `n` letters aur `n - 1` gaps `2n - 1` beech dete hain.
- **1 beech ke mirror pieces ek ke andar ek hote hain.** Agar `tat` mirror hai, to uske andar `a` bhi. Agar mirror ke theek bahar ka pair nahi milta, to is beech ka koi bada piece mirror nahi, kyunki wo pair uske andar hoga.
- **Isliye badhne ka har safal step theek 1 mirror piece hai.** Agar ek beech `k` steps badhta hai, to uske theek `k` mirror pieces hain. Jawab saare `2n - 1` beech par `k` ka jod hai.

**Pehle ek galat mod.** Ek jaise letters ki row aasan hai: `r` barabar bangles ke run me `r(r + 1) / 2` pieces hain, sab mirror. To koi row ko barabar letters ke runs me todta hai aur har run ke liye `r(r + 1) / 2` jodta hai. `tattoo` me runs `t`, `a`, `tt`, `oo` hain, sizes 1, 1, 2, 2, to ye `1 + 1 + 3 + 3 = 8` deta hai. **Par ye galat jawab deta hai!** Jawab 9 hai. Piece `tat` alag letters se bana mirror hai, aur wo 2 runs ko paar karta hai. **Seekh: jo formula ek khaas shakal (saare letters barabar) par chalta hai wo hal nahi hai. Wo gun dhoondho jo har mirror piece me hai, yahan uska beech, aur usi ke zariye gino.**

**Doosra galat mod.** Koi "do baar ginne se bachne ke liye" har mila mirror piece strings ke ek set me daalta hai, aur set ka size print karta hai. `aaaa` par set `{a, aa, aaa, aaaa}` hai aur print hua jawab 4 hai. **Par ye galat jawab deta hai!** Sawaal position se ginta hai, aur jawab 10 hai. **Seekh: data structure chunne se pehle tay karo ki 1 cheez kya hai. Set theek wahi dohraav hata deta hai jo is samasya ko rakhne hain.**

### Brute force

Seedha tareeka definition ke peeche chalta hai: har piece `s[i..j]` ko uske siron se 2 pointers lekar jaancho, aur har mirror ke liye 1 jodo.

```
total = 0
for i = 0 .. n - 1:
    for j = i .. n - 1:
        a = i, b = j
        while a < b and s[a] == s[b]: a++, b--
        if a >= b: total++
print total
```

Ye saaf taur par sahi hai: har piece theek ek baar jaancha jaata hai, aur piece tabhi mirror hai jab siron se beech tak saare pairs milte hain.

Ye kitna slow hai? `n(n + 1) / 2` pieces hain, `n = 5000` ke liye lagbhag `1.25 · 10^7`. Sirf itna theek hai. Dikkat check me hai: length `L` ka mirror piece `L / 2` comparisons leta hai. Jab har bangle ek hi rang ki ho, har piece mirror hai, aur total lagbhag `n³ / 12` hai, yaani `10^10` comparisons. Iska hamara C++ version us test par 6 seconds se zyada leta hai, 1 second ki limit ke saamne. Random rangon par ye jaldi hai, kyunki zyaadatar checks pehle pair par ruk jaate hain, isliye sirf random tests dikkat ko chhupa denge.

Barbaadi kahan hai? `abba` jaanchna `a` ko `a` se aur `b` ko `b` se compare karta hai. `bb` jaanchna `b` ko `b` se dobara compare karta hai. Ek hi beech wale saare pieces andar ke comparisons dohraate hain. Beech se badhna har comparison ek baar karta hai aur har safalta par ek piece ginta hai.

### Optimal

**Har beech ke chaaron taraf badhao aur steps ki ginti jodo.**

Beech ko `c = 0, 1, ..., 2n - 2` number do, aur `lo = c / 2` aur `hi = lo + c % 2` rakho. Even `c` `lo == hi` deta hai, letter beech. Odd `c` `hi == lo + 1` deta hai, gap beech. Phir:

```
k = 0
while lo - k >= 0 and hi + k < n and s[lo - k] == s[hi + k]: k++
total += k
```

Letter beech me pehla step letter ko khud se compare karta hai, isliye `k ≥ 1`: akeli bangle wahin gini jaati hai. Gap beech me `k` 0 ho sakta hai.

**Har mirror piece theek ek baar kyun gina jaata hai?** Koi bhi mirror piece `s[i..j]` lo. Uska theek 1 beech hai: letter `(i + j) / 2` jab `j - i` even ho, ya `(i + j) / 2` ke baad ka gap jab `j - i` odd ho. Us beech se ye wo piece hai jo theek `(j - i) / 2 + 1` steps ke baad milta hai, aur uske andar ka har pair milta hai, isliye badhna kam se kam wahan tak jaata hai. To ye ek baar gina jaata hai, apne beech par, apne step par, aur kabhi kisi aur beech par nahi. Aur jo bhi step gina jaata hai wo asli mirror piece hai, kyunki uske saare pairs compare hue aur mile.

Example 1 ko is loop ke saath chalaate hain:

| c | lo | hi | middle | k | total |
|---|---|---|---|---|---|
| 0 | 0 | 0 | `t` | 1 | 1 |
| 1 | 0 | 1 | gap `t a` | 0 | 1 |
| 2 | 1 | 1 | `a` | 2 | 3 |
| 3 | 1 | 2 | gap `a t` | 0 | 3 |
| 4 | 2 | 2 | `t` | 1 | 4 |
| 5 | 2 | 3 | gap `t t` | 1 | 5 |
| 6 | 3 | 3 | `t` | 1 | 6 |
| 7 | 3 | 4 | gap `t o` | 0 | 6 |
| 8 | 4 | 4 | `o` | 1 | 7 |
| 9 | 4 | 5 | gap `o o` | 1 | 8 |
| 10 | 5 | 5 | `o` | 1 | 9 |

Total 9 par khatam hota hai, haath ki ginti jitna.

Example 4, `abba`, 1 beech ko dohra kaam karte dikhata hai. Letters `1, 1, 1, 1` dete hain. Gap 0|1 (`a`, `b`) aur gap 2|3 (`b`, `a`) 0 dete hain. Gap 1|2 (`b`, `b`) badhta hai: `bb` milta hai, phir `a` aur `a` milte hain, `abba` deta hai, phir badhne ke liye letters khatam. To wahan `k = 2`, aur total `4 + 2 = 6` hai. Dono lambe mirror pieces ek hi beech par gine jaate hain, steps 1 aur 2 par.

**Sabse bade jawab ki jaanch.** 1 rang ki row me bounds ke andar har comparison safal hota hai, isliye beech utna badhta hai jitna row ijaazat de. Letter `m` `min(m + 1, n - m)` steps badhta hai aur `m` ke baad ka gap `min(m + 1, n - m - 1)` steps. `n = 4` ke liye ye letters se `1, 2, 2, 1` aur gaps se `1, 2, 1` hai, kul `10`, jo `4 · 5 / 2` hai. Aam taur par jod theek `n(n + 1) / 2` hai: 1 rang ki row ka har piece mirror hai, aur loop har ek ko ek baar ginta hai. To loop upper bound par theek tab pahunchta hai jab pahunchna chahiye.

Aur Example 2, `aaaa`: beech `1, 1, 2, 2, 2, 1, 1` steps badhte hain. Letter 1 2 steps badhta hai (`a`, `aaa`), gap 1|2 2 steps (`aa`, `aaaa`), aur letter 2 2 steps (`a`, `aaa`). Jod `1 + 1 + 2 + 2 + 2 + 1 + 1 = 10` hai. Dhyaan do ki `(0, 1)` wala `aa` gap 0|1 par milta hai, `(1, 2)` wala `aa` gap 1|2 par aur `(2, 3)` wala `aa` gap 2|3 par: 3 alag beech, to 3 alag pieces, theek jaisa samasya chahti hai.

> **Note:** Ginti badhne ke steps ka jod hai, isliye kaam aur jawab lagbhag ek hi number hain: loop har mirror piece ke liye 1 safal comparison aur har beech ke liye 1 fail comparison karta hai. Kam mirror pieces hon to fast, jab har piece mirror ho to lagbhag `n² / 2` steps. `12502500` pieces ko 1 ke baad 1 karke isse tez nahi gin sakte, jab tak Manacher's jaisa smart algorithm na ho.

**C++.**

```cpp
long long total = 0;
for (int c = 0; c < 2 * n - 1; c++) {
    int lo = c / 2, hi = lo + c % 2;
    int k = 0;
    while (lo - k >= 0 && hi + k < n && s[lo - k] == s[hi + k]) k++;
    total += k;
}
cout << total << '\n';
```

`while` ke andar kram zaroori hai: 2 bounds checks pehle aate hain, aur `&&` pehle false hisse par ruk jaata hai, isliye `s[-1]` aur `s[n]` kabhi nahi padhe jaate.

**Java.**

```java
long total = 0;
for (int c = 0; c < 2 * n - 1; c++) {
    int lo = c / 2, hi = lo + c % 2;
    int k = 0;
    while (lo - k >= 0 && hi + k < n && s[lo - k] == s[hi + k]) k++;
    total += k;
}
System.out.println(total);
```

`s` `toCharArray()` se bana ek `char[]` hai. Array se `s[i]` padhna seedha hai; `charAt` bhi chalta hai par har call par bounds jaanchta hai.

**Python ke liye ek note.** Python ka jo loop har step par 1 pair compare karta hai uska kharcha lagbhag 0.2 microseconds per step hai. 5000 barabar bangles par `12502500` safal steps hain, jo lagbhag 2.5 seconds lete hain. Python reference wahi ginti rakhta hai par pehle list slices se ek saath 32 pairs compare karta hai: wo row ki ek ulti copy `t` rakhta hai, jisme `t[n - 1 - i]` `s[i]` hai. Tab `lo` se left jaate letters `t` ka slice hain, aur `hi` se right jaate letters `s` ka slice. Jab 32 letters ke 2 slices barabar hon, `k` 32 se uchhalta hai. Phir wo 1 pair ek baar me khatam karta hai. Ginti wahi hai.

**Ek aur O(n²) tareeka, aur hum use kyun nahi lete.** Mirrors ka ek ke andar ek hona ek table method bhi deta hai: `pal[i][j]` true hai jab `s[i] == s[j]` aur andar ka `s[i + 1 .. j - 1]` mirror ho (ya usme 2 se kam letters hon). Table ko piece ki length se bharo, pehle 1, phir 2, phir 3, aur true cells gino. Ye bhi O(n²) time hai, aur expansion wali wajah se hi sahi hai. Par isme `n²` cells ki table lagti hai: `n = 5000` ke liye `2.5 · 10^7` cells, 1 byte per cell par bhi lagbhag 25 MB, aur ye random row par bhi har cell dekhta hai jahan lagbhag kuch bhi mirror nahi. Expansion ko table nahi chahiye aur wo har mismatch par jaldi ruk jaata hai. Table tabhi faayde ki hai jab baad me alag pieces ke baare me kai sawaalon ke jawab dene hon, jaise neeche ke ek follow-up me.

**Complexity ke dabbe.** Brute force worst case me O(n³) hai. Expansion O(n²) time aur O(1) extra space hai. Manacher's algorithm saari badhne ki ginti O(n) me nikaalta hai aur `n = 10^6` ki ijaazat deta, jahan ginti ko khud 64 bits chahiye. Har beech par binary search ke saath hashing O(n log n) deta hai. `n ≤ 5000` ke liye expansion sahi auzaar hai.

## Code likho

Agar "badhne ka 1 step = 1 mirror piece" saaf hai, to code 6 lines ka hai. Pehle sanity checks:

- Kya loop saare `2n - 1` beech dekhta hai, `c` 0 se `2n - 2` tak?
- Kya letter beech akeli bangles ginte hain (pehla step letter ko khud se compare karta hai)?
- Kya gap beech `hi = lo + 1` se shuru hote hain?
- Kya letters compare karne se pehle bounds jaanche jaate hain?
- Kya har beech ke liye `k` total me joda jaata hai, `k = 0` bhi?
- Kya total aise type me hai jo `12502500` rakh sake? (`int` rakhta hai; badi limits ke liye `long long` / `long` safe hai.)

**Overflow kaisa dikhta.** In limits par kuch overflow nahi hota. Par maan lo aage ka version `n = 10^5` ki ijaazat de. Tab 1 rang ki row me `100000 · 100001 / 2 = 5000050000` mirror pieces hain. 32-bit `int` sirf `2^32` se modulo ka remainder rakhta hai, isliye `int total` wala Java solution `705082704` print karega, bina error aur bina chetaavni. Isiliye reference total ko 64 bits me rakhta hai jabki aaj `int` kaafi hai: type jawab ke size ke peeche chalna chahiye, aur yahan jawab ka size `n²` ki tarah badhta hai.

**Input padhne ke baare me.** Row bina spaces ka 1 token hai, isliye `cin >> n >> s`, `In` class, ya `split()` sab use sahi padhte hain.

[[code-tabs]]

Saare 5 versions ek hi kaam karte hain: beech par 1 loop, 1 `while` jo badhta hai, aur `total += k`. C++ aur Java code line dar line milte hain. C version row ko `scanf("%s", s)` se `n + 2` bytes ke buffer me padhta hai, jo letters aur band karne wale `\0` ke liye kaafi hai. JavaScript `charCodeAt` values compare karta hai, jo 1-letter strings banane se bachata hai, aur ek saada number total ko theek rakhta hai kyunki wo `2^53` se bahut neeche rehta hai. Python note wale 32-pair slices use karta hai.

## Jaancho aur seekho

Code ko Sample 1, `tattoo`, par chalaate hain. Hum har beech, wo kitne steps badhta hai, aur chalta total dekhte hain.

[[visual:mirror-pieces-dry-run]]

Beech letter `a` 2 steps badhta hai (`a` aur `tat`), gaps `t t` aur `o o` 1 step har ek, baaki har letter 1 step, aur baaki gaps 0 steps. Total 9 hai.

**Time complexity:** worst case me O(n²), aur zyaadatar rows par bahut kam: har mirror piece ke liye 1 comparison plus har beech ke liye 1. `n = 5000` ke liye ye zyada se zyada lagbhag `1.25 · 10^7` comparisons hain, har piece jaanchne ke lagbhag `10^10` ke saamne. **Space complexity:** row ke alawa O(1) (Python 1 ulti copy rakhta hai, O(n)).

Dilchasp observations:

- **Us gun ke zariye gino jo har cheez me hai.** Har mirror piece ka theek 1 beech hai, isliye beech dar beech ginna har piece ko theek ek baar ginta hai.
- **Badhne ki ginti pieces ki ginti hai.** 1 beech se `k` steps matlab `k` ek ke andar ek mirror pieces. Jawab bas `k` ka jod hai.
- **Ek jaise dikhne wale pieces phir bhi alag pieces hain.** Alag positions matlab alag beech, isliye loop unhe bina extra kaam ke alag ginta hai.
- **Jawab kam se kam `n` aur zyada se zyada `n(n + 1) / 2` hai.** Dono seemaayein pahunchi jaati hain: aisi row se jisme paas-paas 2 barabar letters nahi, aur 1 rang ki row se.
- **Random rows meharbaan hain; ek jaisi rows kathor.** Random rang kam mirror pieces dete hain, isliye brute force bhi fast dikhta hai. Tests 1 rang ki rows, `abab...` aur dohraaye gaye chhote mirror words use karte hain taaki asli kharcha dikhe.

Humne kaise test kiya:

- Brute force, jo har piece jaanchta hai, ne har chhota test check kiya.
- Even mirror pieces wali rows (`tattoo`, `abba`, barabar letters ke runs) sirf letter beech se badhna pakadti hain.
- Wo rows jinme paas-paas 2 barabar letters nahi (jawab theek `n`) akeli bangles bhoolna pakadti hain.
- `aaaa` aur lambe runs alag pieces ginna pakadte hain.
- Bilkul shuru aur bilkul ant par lagaaye mirror pieces badhne ke bounds jaanchte hain.
- 1 rang ki 5000 bangles sabse bada jawab, `12502500`, deti hain aur har piece jaanchna bahut slow bana deti hain.

**Stress test kaam aata hai.** Ek loop likho jo sirf 2 rangon se 1 se 10 bangles ki random rows banaye, fast ginti ko brute force se compare kare, aur pehle farak par ruk jaaye. 2 rangon ke saath dono tarah ke mirror pieces har jagah hote hain, isliye chhoota gap beech ya chhooti akeli bangle turant dikh jaati hai, itni chhoti row par ki haath se gini ja sake.

Aam galtiyan:

- Sirf `n` letters se badhna aur har even piece chhod dena.
- Letter beech ke liye `k` 1 se shuru karna **aur** letter ko phir se khud se compare karna, jo har akeli bangle ko do baar ginta hai.
- "1 letter asal me mirror nahi" soch kar akeli bangles chhod dena. Statement kehta hai ki wo mirror hai.
- Pieces ko set me daalna, jo har position ki jagah har roop ko ek baar ginta hai.
- Bounds jaanchne se pehle letters compare karna.

Is chapter ke related problems: `longest-mirror-chant` (wahi badhna, ginne ki jagah sabse lamba piece rakhna), `distinct-mirror-words` (har alag dikhne wale mirror piece ko ek baar ginna, "kitne" ka doosra matlab) aur `front-letters-to-mirror` (index 0 se shuru hone wala sabse lamba mirror piece).

Interview follow-ups:

- **Agar `n` `10^6` tak ho?** 1 rang ki row par O(n²) bahut slow hai, aur ginti lagbhag `5 · 10^11` tak ja sakti hai, isliye 64 bits chahiye. Manacher's algorithm saari badhne ki ginti O(n) me deta hai; jawab unka jod hai.
- **Agar sirf kam se kam `m` letters ke pieces gine jaayein?** 1 beech se har step par length 2 badhti hai, isliye kam se kam `m` letters ke pieces ek tay pehle step se aage ke saare steps hain. `k` ki jagah `max(0, k - first + 1)` jodo, jahan `first` wo pehla step hai jiski length `m` tak pahunchti hai.
- **Agar kai sawaal hon, har ek `s[l..r]` ke andar ki ginti poochhe?** O(n²) me ek table `pal[i][j]` (kya `s[i..j]` mirror hai) banao, phir 2D prefix count, aur har sawaal O(1) me. Memory O(n²) hai, bits ya bytes ke saath `n` lagbhag 5000 ke liye theek.
- **Agar pieces letters skip kar sakein (subsequences)?** Tab ye `(i, j)` par dynamic programming ginti hai, aur numbers exponentially badhte hain, isliye jawab aksar ek prime ke modulo me poochha jaata hai.
- **Agar har alag dikhne wala piece ek baar gina jaaye?** Wo `distinct-mirror-words` hai: wahi badhna plus dohraav pehchaanne ka tareeka, jaise `(start, length)` hashes ka set.

**Revision card:** jawab = saare `2n - 1` beech par badhne ke steps `k` ka jod (letter beech me akeli bangle shaamil); har mirror piece ka theek 1 beech hai, isliye wo ek baar gina jaata hai; yahan zyada se zyada `n(n + 1) / 2 = 12502500`, jo `int` me aata hai; O(n²), 1 rang worst case hai.

**Cheezein bina chhode aur bina dohraaye ginni hon, to wo 1 gun dhoondho jo har cheez me theek ek baar ho, aur usi gun ke zariye gino: mirror pieces ke liye wo beech hai.**
