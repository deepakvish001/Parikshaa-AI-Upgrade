## Samasya

**Readings `a[1..n]`, ek gap `k` aur ek tolerance `t` diye hain. Sabse chhota `j` dhoondho jiske liye koi pehle wala `i` ho jisme `j - i ≤ k` aur `|a[i] - a[j]| ≤ t`. Us `j` ke liye sabse bada aisa `i` `j` ke saath print karo. Agar aisi koi jodi nahi hai, to `-1` print karo.**

```
Input:
7 3 3
2 9 -5 15 -1 8 17

Output:
4 7
```

Reading 7 17 hai aur reading 4 15 hai. Wo `7 - 4 = 3` minute door hain, jo chalta hai kyunki `k = 3`, aur unme `2` ka fark hai, jo chalta hai kyunki `t = 3`. Reading 7 se pehle khatam hone wali koi jodi dono test paas nahi karti.

## Samasya samjho

Echo ko **2 shartein ek saath** chahiye: time me paas aur value me paas. Zyaadatar galat jawab inme se sirf 1 check karte hain, to chalo dono ko dekhte hain.

- **Time me paas:** `j - i ≤ k`. Reading `j` sirf apne theek pehle ki `k` readings ke saath jodi bana sakti hai: `j - 1`, `j - 2`, ..., `j - k`. Ise `k` chaudi ek window samjho jo `j` ke saath right ki taraf khiskti hai.
- **Value me paas:** `|a[i] - a[j]| ≤ t`. 2 readings ka barabar hona zaroori nahi; unme `t` tak ka fark ho sakta hai. `t = 0` par unhe barabar hona hoga.

Sample 1, ek table me:

| j | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| a[j] | 2 | 9 | -5 | 15 | -1 | 8 | 17 |

Readings 1 aur 5 dekho: `2` aur `-1` me `3` ka fark hai, to wo value me paas hain. Par `5 - 1 = 4` `k = 3` se zyada hai, to wo echo **nahi** hain. Readings 2 aur 6, `9` aur `8`, ki bhi yahi dikkat hai: value me paas, 4 minute door. Pehli sachchi echo `(4, 7)` hai.

**Kaunsi echo print karein?** Kai ho sakti hain. Rule 1 tay karta hai: pehle sabse chhota `j`, yaani wo echo jo time me sabse pehle poori hoti hai, aur phir us `j` ke liye sabse bada `i`, yaani uske sabse paas wali pehle ki reading. Sample 2 dikhata hai ki doosra hissa kyun chahiye: reading 3 (`10`) reading 1 (`7`) aur reading 2 (`13`) dono ke paas hai, to `j = 3` ke 2 partners hain, aur hum `2 3` print karte hain.

> **Note:** "Sabse chhota `j`, phir sabse bada `i`" jaisa rule sajawat nahi hai. Ye output ko unique banata hai, taaki ek seedha exact checker use judge kar sake. Jab interviewer kahe "koi bhi aisi jodi return karo", to poochho ki kya koi bhi jodi chalegi; yahan nahi chalegi, aur loops ka order tay karta hai ki aapko kaunsi jodi milti hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n, k, t and a[1..n] -> walk j = 1..n, keeping the last k readings in a fast lookup -> stop at the first echo -> print "i j" or -1
```

### Input ke sawaal

- Kitni readings? **1 se 2 · 10^5 tak.** 1 reading par koi jodi nahi.
- `k` kitna bada? **1 se `n` tak.** `k = n` par har pehle ki reading window me hai.
- `t` kitna bada? **0 se 10^9 tak.** `t = 0` ka matlab "barabar".
- Reading kitni badi? **-10^9 se 10^9 tak.** Yahan negative readings aam hain, aur hal ke liye bahut maayne rakhti hain.
- Kya readings dohra sakti hain? **Haan.** `k` minute ke andar ki 2 barabar readings hamesha echo hain.

### Output ke sawaal

- Kitni lines? **Theek 1:** ya to `i j` ya `-1`.
- Kya `i < j`? **Haan,** hamesha, aur dono 1-based positions hain.
- Kya values `int` me aati hain? Reading `int` me aati hai, aur `t + 1 ≤ 10^9 + 1` bhi. Ek fark `a[i] - a[j]` `2 · 10^9` tak ja sakta hai, jo `2,147,483,647` se bas thoda neeche hai. Ye fit hota hai, par bas kinaare par, isliye hum readings phir bhi 64-bit me rakhte hain: C++ me `long long` aur Java me `long`. Isme kuch kharch nahi aur fikr khatam.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se hal karte hain.

**Example 1:** Sample 1, `k = 3`, `t = 3`, readings `2 9 -5 15 -1 8 17` → `4 7`.

**Kyun ye example?** Isme asli jawab se pehle 2 jaal hain. Jodiyan `(1, 5)` aur `(2, 6)` value me paas hain par 1 minute zyada door hain. Jo hal time window bhool jaata hai wo `1 5` print karta hai. Isme negative readings bhi hain, jo tab maayne rakhengi jab hum readings ko buckets me daalenge.

**Example 2:** Sample 2, `k = 2`, `t = 3`, readings `7 13 10` → `2 3`.

**Kyun ye example?** Reading 3 ke 2 partners hain, 1 value me usse neeche aur 1 upar. Jawab ko baad wala chunna hai. Jo hal pehle dekhe gaye partner par ruk jaata hai wo `1 3` print kar sakta hai.

**Example 3:** Sample 3, `k = 1`, `t = 0`, readings `4 6 4 6 4` → `-1`.

**Kyun ye example?** Barabar values hain, par kabhi bagal bagal nahi. `k = 1` par sirf padosi ginte hain, to koi echo nahi, aur output `-1` hai.

**Example 4:** `k = 1`, `t = 4`, readings `-3 3` → `-1`.

**Kyun ye example?** 2 readings me `6` ka fark hai, `4` se zyada. Ye maasoom lagta hai, par ye ek bahut aam bucket bug ko tod deta hai, jaise hum dekhenge.

Chalo Example 1 ko reading 1 se, dheere aur imaandari se chalaate hain. Har `j` ke liye hum window ki readings ko, sabse paas wali se shuru karke, peeche dekhte hain.

- `j = 1`: isse pehle kuch nahi.
- `j = 2` (`9`): reading 1 (`2`) dekho. Fark `7`. Nahi.
- `j = 3` (`-5`): readings 2 (`9`, fark `14`) aur 1 (`2`, fark `7`). Nahi.
- `j = 4` (`15`): readings 3, 2, 1 jinke fark `20`, `6`, `13` hain. Nahi.
- `j = 5` (`-1`): window readings 4, 3, 2 hai (reading 1 4 minute peeche hai, bahar). Fark `16`, `4`, `10`. Nahi. Reading 1 `3` deti, par wo ginti nahi.
- `j = 6` (`8`): readings 5, 4, 3 dete hain `9`, `7`, `13`. Nahi. Reading 2 (`9`, fark `1`) window ke bahar hai.
- `j = 7` (`17`): reading 6 (`8`, fark `9`), reading 5 (`-1`, fark `18`), phir reading 4 (`15`, fark `2`). **Haan.** `4 7` print karo.

Observations:

- **Hum `j` ko left se right scan karte hain aur pehli hit par ruk jaate hain.** Isse sabse chhota `j` muft me milta hai.
- **Fixed `j` ke liye hume sabse latest partner chahiye.** `j - 1` se peeche scan karna ise muft me deta hai, kyunki pehli hit hi sabse bada `i` hai.
- **Sirf aakhri `k` readings maayne rakhti hain.** `k` se zyada peeche ki reading `j` ke saath jodi nahi bana sakti, aur kisi baad wali reading ke saath bhi nahi, kyunki baad wali readings time me usse aur bhi door hain. To jab ek reading window se nikal gayi, wo hamesha ke liye gayi.
- **Pehli echo se pehle window "saaf" hai.** Window ke andar koi 2 readings ek doosre ke paas nahi hain. Agar 2 hoti, to unme se baad wali ek pehle ka `j` hoti jiski echo hoti, aur hum pehle hi ruk chuke hote. Ye baat tez hal ko seedha banayegi.

**Pehle ek galat raasta.** Chapter ne abhi sikhaya "set batata hai *kya ye wahan hai?*". To pehla idea window ki readings ka hash set hai: `a[j]` daalo, jab `a[j - k]` nikle to use hatao, aur har `j` ke liye poochho "kya `a[j]` se `t` ke andar koi value set me hai?". **Par hash set sirf ye bata sakta hai "kya ye exact value wahan hai?".** Poori range `a[j] - t .. a[j] + t` ke baare me poochhne ke liye hume `2t + 1` alag sawaal poochhne padenge, aur `t` `10^9` ho sakta hai. Ye bekaar hai. **Seekh: hash set exact keys dhoondhta hai. Use "paas" ke liye use karna hai to paas wali values ko ek hi key deni hogi.** Yahi buckets karte hain.

**Ek doosra galat raasta.** Sorting lalchaati hai: readings sort karo aur paas wali values bagal me aa jaati hain. Par sorting time ka order mita deti hai, aur hume `j - i ≤ k` chahiye. Hum `(value, index)` jodiyan sort karke padosi dekh sakte hain, par tab *pehla* `j` dhoondhne me aur mehnat lagti hai. Window ka ek balanced tree (`std::set` ya `TreeSet`) O(n log k) me chalta hai, aur wo achha jawab hai. Par ye chapter hashing ka hai, aur ek O(n) raasta hai.

### Brute force

Theek wahi karo jo humne haath se kiya.

```
for j = 1 .. n:
    for i = j - 1 down to max(1, j - k):
        if |a[i] - a[j]| <= t:
            print i, j and stop
print -1
```

Ye saaf sahi hai. Bahar ka loop sabse chhota `j` dhoondhta hai, aur kyunki andar ka loop `j - 1` se neeche jaata hai, uski pehli hit sabse bada `i` hai.

Ye kitna dheema hai? Jab jaldi echo nahi hoti, har `j` `k` tak readings dekhta hai: lagbhag `n · k` steps. `n = 1.35 · 10^5` aur `k` `10^5` ke paas hone par ye lagbhag `9 · 10^9` comparisons hain, aur C++ version 1 second ki limit ke saamne 6 second se zyada chalta hai. Jab echoes jaldi aati hain to brute force bhi jaldi ruk jaata hai, to koi test use tabhi chot deta hai jab bahut der tak echo na ho, aur theek aise hi tests hum shaamil karte hain.

Barbaadi kahan hai? Har `j` ke liye hum `a[j]` ko window ki har reading se milaate hain, jabki unme se lagbhag sab value me door hain. Hume seedha un kuch readings par koodna hai jo paas ho sakti hain.

### Optimal

**Buckets.** Number line ko `w = t + 1` chaude tukdon me kaato:

- bucket `0` me values `0 .. t`,
- bucket `1` me `t + 1 .. 2t + 1`,
- bucket `-1` me `-(t + 1) .. -1`, aur aise hi aage.

Value `x` ka bucket hai `x` ko `w` se bhaag dekar, **neeche ki taraf round karke**: `b(x) = floor(x / w)`.

2 baatein buckets ko kaam ka banati hain:

1. **Ek hi bucket ⇒ paas.** 1 bucket ki 2 values me zyada se zyada `w - 1 = t` ka fark hai. To ek hi bucket ki 2 readings hamesha value me paas hain.
2. **2 ya zyada bucket door ⇒ door.** Agar `b(x) ≤ b(y) - 2`, to unke beech `t + 1` chauda ek poora bucket hai, to `y - x ≥ t + 2 > t`.

To bucket `b` wali reading `a[j]` ka paas wala partner sirf bucket `b - 1`, `b` ya `b + 1` me ho sakta hai. Padosi buckets me wo paas ho bhi sakta hai aur nahi bhi, isliye wahan hum asli fark check karte hain.

**Har bucket kya rakhta hai?** Yahan saaf window kaam aati hai. Pehli echo se pehle window ki 2 readings kabhi ek bucket share nahi karti, kyunki baat 1 se wo echo hoti. To har bucket me **window ki zyada se zyada 1 reading** hoti hai. Hum har bucket id ke liye bas 1 index rakhte hain: latest reading jo usme giri. Ye ek hash map hai `last: bucket id → index`.

Hume purani readings hataani bhi nahi padti. Agar `last[nb]` `k` se zyada peeche ki reading ko point karta hai, to check `j - i ≤ k` use reject kar deta hai. Aur agar kisi bucket ki latest reading bahut purani hai, to us bucket ki har pehle wali reading aur bhi purani hai. To "har bucket ka latest index aur ek window check" bas itna hi chahiye.

**Loop:**

```
w = t + 1
for j = 1 .. n:
    b = floor(a[j] / w)
    best = 0
    for nb in b - 1, b, b + 1:
        i = last[nb] (if present)
        if j - i <= k and |a[i] - a[j]| <= t and i > best: best = i
    if best > 0: print best, j and stop
    last[b] = j
print -1
```

Ek saath 3 tak candidates valid ho sakte hain (har bucket me 1), jaise Sample 2 dikhata hai: `7` bucket `1` me hai aur `13` bucket `3` me, aur bucket `2` wala `10` dono ke paas hai. Hum sabse bada index lete hain.

Chalo Example 1 ko `w = 4` ke saath chalaate hain:

| j | a[j] | b = floor(a[j] / 4) | check hue candidates | nateeja |
|---|---|---|---|---|
| 1 | 2 | 0 | koi nahi | `last[0] = 1` |
| 2 | 9 | 2 | koi nahi | `last[2] = 2` |
| 3 | -5 | -2 | koi nahi | `last[-2] = 3` |
| 4 | 15 | 3 | bucket 2: index 2, value 9, fark 6 | `last[3] = 4` |
| 5 | -1 | -1 | bucket -2: index 3, fark 4; bucket 0: index 1, 4 peeche | `last[-1] = 5` |
| 6 | 8 | 2 | bucket 2: index 2, 4 peeche; bucket 3: index 4, fark 7 | `last[2] = 6` |
| 7 | 17 | 4 | bucket 3: index 4, 3 peeche, fark 2 | **echo `4 7`** |

Row 5 window ko kaam karte dikhati hai: reading 1 ek padosi bucket me baithi hai aur value me paas hai, par wo 4 minute peeche hai. Row 6 latest-index rule dikhati hai: jab `j = 6` aata hai tab bucket 2 abhi bhi reading 2 ko point karta hai; wo bahut purani hai, aur phir `last[2]` 6 ban jaata hai.

**Neeche round karna maayne rakhta hai.** Row 5 me `-1` dekho. `floor(-1 / 4) = -1`. C++ aur Java me `-1 / 4` `0` hai, kyunki unka integer division **0 ki taraf round karta hai**. Tab `-1` bucket `0` me chali jaati, jo `0 .. 3` ka bucket hai, aur bucket `0` chupke se `-3 .. 3` rakhta: 7 values, `w` se chauda. Baat 1 toot jaati hai. Example 4 nuksaan dikhata hai: `-3` aur `3` dono "bucket 0" me girte hain, aur jo hal "ek hi bucket ⇒ paas" par bharosa karta hai wo `1 2` print karta hai, jabki unme `6 > 4` ka fark hai.

Fix:

- **Python:** `a // w` pehle se neeche round karta hai.
- **Java:** `Math.floorDiv(a, w)`.
- **C++:** `b = a / w; if (a % w < 0) b--;`, kyunki `a % w` theek tab negative hai jab `a` negative ho aur `w` ka multiple na ho.
- **JavaScript:** `Math.floor(a / w)`.

Chalo Example 2 aur Example 4 ko bhi sahi code se chalaate hain.

Example 2, `k = 2`, `t = 3`, to `w = 4`. Reading 1 (`7`) bucket `1` me jaati hai, reading 2 (`13`) bucket `3` me; wo 2 bucket door hain, to reading 2 reading 1 ko dekhti bhi nahi. Reading 3 (`10`) bucket `2` me hai. Bucket `1` index 1 deta hai, 2 peeche, fark 3: valid. Bucket `2` khaali hai. Bucket `3` index 2 deta hai, 1 peeche, fark 3: valid, aur bada. To `best = 2` aur hum `2 3` print karte hain. Agar loop pehle valid candidate par ruk jaata, to wo `1 3` print karta.

Example 4, `k = 1`, `t = 4`, to `w = 5`. Reading 1 (`-3`) bucket `floor(-3 / 5) = -1` me jaati hai. Reading 2 (`3`) bucket `0` me hai, aur bucket `-1` uska padosi hai, to hum asli fark check karte hain: `6 > 4`. Koi echo nahi, aur jawab `-1` hai.

**Ek aur sahi raasta, tulna ke liye.** Window ko ek balanced search tree me rakho (C++ me `std::multiset`, Java me counts ke saath `TreeMap`). Har `j` ke liye `lower_bound` se `≥ a[j] - t` wali sabse chhoti value dhoondho; agar wo hai aur `≤ a[j] + t` hai, to partner hai. Phir `a[j]` daalo aur `a[j - k]` hatao. Ye O(n log k) hai aur isme rounding ki fikr nahi. Ye ginti wale sawaalon ke liye bhi partners aasaani se dhoondhta hai. Par kai partners me se sabse bada `i` paane ke liye tree ko indexes bhi rakhne honge. Buckets ye sab seedhe hashing se de dete hain, aur yahi is chapter ka matlab hai.

> **Note:** Jab bhi aisi value ko bhaag do jo negative ho sakti hai, poochho ki aapki language kaise round karti hai. C, C++ aur Java 0 ki taraf round karte hain; Python neeche ki taraf. Dono sirf non-negative values par sahmat hain. Bucket ids, negative `x` ka `x mod m`, aur negative coordinates ke grid cells, sab isse takraate hain.

**C++.**

```cpp
long long w = t + 1;
unordered_map<long long, int> last;   // bucket id -> latest index in it
for (int j = 1; j <= n; j++) {
    long long b = a[j] / w;
    if (a[j] % w < 0) b--;            // round down
    int best = 0;
    for (long long nb = b - 1; nb <= b + 1; nb++) {
        auto it = last.find(nb);
        if (it == last.end()) continue;
        int i = it->second;
        if (j - i <= k && llabs(a[i] - a[j]) <= t && i > best) best = i;
    }
    if (best > 0) { /* answer: best j */ break; }
    last[b] = j;
}
```

Hum `last.find` use karte hain, `last[nb]` nahi, kyunki `operator[]` har gaayab padosi ke liye ek khaali entry daal deta, har reading par 2 faltu entries.

**Java.**

```java
long w = t + 1;
HashMap<Long, Integer> last = new HashMap<>();   // bucket id -> latest index in it
for (int j = 1; j <= n; j++) {
    long b = Math.floorDiv(a[j], w);             // round down
    int best = 0;
    for (long nb = b - 1; nb <= b + 1; nb++) {
        Integer got = last.get(nb);
        if (got == null) continue;
        int i = got;
        if (j - i <= k && Math.abs(a[i] - a[j]) <= t && i > best) best = i;
    }
    if (best > 0) { /* answer: best j */ break; }
    last.put(b, j);
}
```

`last.get(nb)` gaayab key ke liye `null` deta hai, to hum use pehle `Integer` me rakhte hain. `int i = last.get(nb);` likhna pehle hi gaayab bucket par `NullPointerException` throw karta.

**Ye sahi kyun hai?** Pehla `j` lo jiska partner hai. `j` se pehle ki saari readings bina echo ke process hui, to window ke andar buckets me zyada se zyada 1 reading hai, aur jab wo reading window me ho to `last` use hi point karta hai. `j` ka partner `i` bucket `b - 1`, `b` ya `b + 1` me hai (baat 2), aur wahi reading hai jise `last` wahan point karta hai. Hum saare 3 check karte hain, to har partner dikhta hai aur sabse bada liya jaata hai. Har pehle ke `j` ka koi partner nahi tha, to hum kabhi jaldi nahi rukte. Aur hum kabhi jhoothi jodi print nahi karte, kyunki dono shartein asli values par check hoti hain.

**Complexity boxes.** Brute force O(n · k) hai. Window ka balanced tree O(n log k) deta hai: `≥ a[j] - t` wali sabse chhoti value dhoondho. Buckets average O(n) dete hain, kyunki har reading 3 map lookups aur 1 insert karti hai. Hum O(n) se behtar nahi kar sakte, kyunki saari `n` readings padhni hi hain.

## Code likho

Plan tay hai; code par bharosa karne se pehle ye checks:

- Kya bucket ki chaudai `t + 1` hai, `t` nahi? Chaudai `t` par `t = 0` 0 se bhaag deta.
- Kya negative readings ke liye bucket id **neeche** round hua?
- Kya aap `j - i ≤ k` ko `≤` se check karte ho, `<` se nahi?
- Kya aap **saare 3** buckets me asli fark check karte ho? (Bucket `b` me ye pehli echo se pehle hamesha sach hai, par check karne me kuch kharch nahi aur ye aapko bachata hai.)
- Kya aap **sabse bada** valid `i` lete ho, pehla mila hua nahi?
- Kya aap `a[j]` ko `last` me check ke **baad** daalte ho, taaki reading kabhi khud se jodi na banaye?
- Kya aap partner wale pehle `j` par ruk jaate ho?

**Input size ke baare me.** Ek bada test 1 line par 2 · 10^5 tak readings rakhta hai, 900 KB ke paas. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, aur Java chhoti `In` class (`StringTokenizer` ke saath ek `BufferedReader`). Output 1 line hai, to print karna muft hai.

**Hash map ke baare me.** `unordered_map` aur `HashMap` average har operation O(1) me karte hain. Pehle se jagah reserve karna (C++ me `last.reserve(2 * n + 1)`, Java me `new HashMap<>(4 * n + 4)`) baar baar ke rehashing se bachata hai. Java me keys boxed `Long` objects hain; `n ≤ 2 · 10^5` ke saath ye limits ke andar aaram se hai.

**Stress test karo.** Brute force likho, chhote random inputs banao (`n ≤ 10`, readings `-10 .. 10` me, `t` `0 .. 5` me), aur milaao. Pakka karo ki generator negative readings banata hai, warna rounding bug hamesha chhupa rahega. Pakka karo ki wo bina echo wale cases bhi banata hai, warna window check kabhi test hi nahi hota.

[[code-tabs]]

C++ aur Java programs ek hi steps follow karte hain: padho, `w` nikalo, phir `j` par 1 loop 3 lookups ke saath. C version me built-in hash map nahi hai, to wo ek chhoti open-addressing table rakhta hai: keys aur values ka array jiska size 2 ki power hai, `n` ka kam se kam 4 guna; key ko ek multiplication se milaaya jaata hai aur phir agla khaali slot use hota hai. JavaScript version number keys wala `Map` use karta hai; har bucket id size me `2^53` se neeche rehta hai, to numbers exact hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain aur buckets ko bharte dekhte hain jab tak echo na aa jaaye.

[[visual:echo-buckets-dry-run]]

Buckets readings 1 se 6 paate hain. Readings 5 aur 6 dono ek padosi bucket me paas wali value paati hain, par 4 minute peeche, to window unhe reject karti hai. Reading 7 bucket 3 me reading 4 ko 3 minute peeche 2 ke fark ke saath paati hai, aur jawab `4 7` hai.

**Time complexity:** average O(n): har reading hash map me 3 lookups aur 1 insert leti hai. `n = 2 · 10^5` ke liye ye 10^6 se kam map operations hain, jabki sabse bure tests me brute force ke lagbhag `9 · 10^9` comparisons.

**Space complexity:** readings ke liye O(n) aur map me `n` tak entries. Jo version window se nikalti reading ko hata deta hai wo map ko zyada se zyada `k` entries par rakhta hai.

Dilchasp observations:

- **Buckets "paas" ko "barabar key" bana dete hain.** Hash map range search nahi kar sakta, par wo un 3 buckets ko dhoondh sakta hai jo `a[j]` ke aas paas ki range dhakte hain.
- **Pehli-echo rule buckets ko chhota rakhta hai.** Har bucket me window ki zyada se zyada 1 reading hai, kyunki 2 pehle hi echo hoti. Isiliye har bucket ka 1 index kaafi hai.
- **Purani entries ko hataana nahi padta.** Basi index `j - i ≤ k` me fail hota hai, aur usi bucket ki nayi reading use overwrite kar deti hai.
- **Chaudai `t + 1` hai, `t` nahi.** Chaudai `t + 1` "ek hi bucket" ko theek "fark zyada se zyada `t`" banati hai, aur `t = 0` ko bhi chalati hai: har value apna bucket hai.
- **Negative values ko neeche round karna padta hai.** Ye wahi masla hai jo negative number ke `% m` ka hai, aur ye programs ko chupchaap tod deta hai.

Humne kaise test kiya:

- Brute force ne har chhota test check kiya.
- `-3` aur `3`, `t = 4` wala test C++ ke 0 ki taraf round karne wale division ko pakadta hai, aur mile-jule signs wale random tests ise dobara pakadte hain.
- Jin tests me paas wali value theek `k + 1` peeche hai wo gaayab window check pakadte hain, aur jin tests me akeli echo theek `k` peeche hai wo `≤` ki jagah `<` pakadte hain.
- Sample 2 aur 2 alag buckets me partners wala ek edge test check karte hain ki sabse bada `i` print ho.
- `10^9` aur `-10^9` ki readings `t = 10^9` ke saath sabse bada fark check karti hain.
- `1.35 · 10^5` readings, `10^5` ke paas `k` aur ant tak koi echo nahi wale tests O(n · k) scan ko seconds tak chalaate hain.

Aam galtiyan:

- Negative readings ke liye bucket id ko 0 ki taraf round karna.
- Chaudai `t` lena (aur `t = 0` par 0 se bhaag dena).
- Window check bhoolna, ya `j - i < k` likhna.
- Padosi buckets par bina asli fark check kiye bharosa karna.
- Sabse bade `i` ki jagah pehla mila partner print karna.
- Check se pehle `a[j]` daalna, jisse wo khud ko hi paa leti hai.

Is chapter ke related problems: `run-after-one-new-card` (values ka set aur runs ke beech ke gaps), `first-revisit-on-walk` (pehli baar jab koi state dobara dikhe tab ruko) aur `distinct-value-pairs-target` (ek set jo batata hai "kya partner value wahan hai?").

Interview follow-ups:

- **Agar pehli dhoondhne ki jagah saari echoes ginni hon?** Tab buckets me sirf 1 reading nahi rehti. Window ka sorted structure (ya compressed values par Fenwick tree) use karo aur `a[j] - t .. a[j] + t` ki values gino: O(n log n).
- **Agar `t` bahut bada ho par `k` bahut chhota?** Tab brute force O(n · k) sabse seedha choice hai. Chunne se pehle hamesha 2 limits ki tulna karo.
- **Agar readings stream me aayein aur memory tang ho?** Jab `a[j - k]` window se nikle to use uske bucket se hatao; map me kabhi `k` se zyada entries nahi hoti.
- **Agar "paas" ka matlab 2D grid me `|i - j| ≤ k` ho, ya 2D me doori?** Buckets 2D me bhi chalte hain: `t + 1` side ke cells, cell ids ki jodi se keyed, aur ek point ke aas paas ke 9 cells check karo.
- **Seedha sort kyun nahi?** Sorting time ka order kho deti hai. Wo "kya koi jodi value me paas hai?" ke liye bina window ke chalti hai, par "time aur value dono me paas" ke liye nahi.

**Revision card:** bucket id `floor(a / (t + 1))`; ek bucket ⇒ paas, 2+ door ⇒ door; pehli echo se pehle har bucket me window ki ≤ 1 reading; map bucket → latest index; `b - 1, b, b + 1` ko `j - i ≤ k` aur asli fark ke saath check karo; O(n).

**Jab hash map ko batana ho "kya kuch paas hai?", to paas wali values ko ek hi key do: line ko `t + 1` chaude buckets me kaato, aur sirf apna bucket aur uske 2 padosi dekho.**
