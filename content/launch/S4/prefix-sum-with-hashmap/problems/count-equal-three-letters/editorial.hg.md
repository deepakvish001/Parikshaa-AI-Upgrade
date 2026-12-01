## Samasya

**`n` letters ki ek string `s` di hai, har letter `a`, `b` ya `c`. Lagaataar letters ke wo non-empty stretches gino jinme `a`, `b` aur `c` barabar baar aate hain.**

```
Input:
8
bcacbaba

Output:
5
```

Barabari wale stretches hain events 1 se 3 (`bca`), 3 se 5 (`acb`), 4 se 6 (`cba`), 1 se 6 (`bcacba`) aur 2 se 7 (`cacbab`). Pehle 3 me har house ki 1 jeet hai, aakhri 2 me har house ki 2 jeet.

## Samasya samjho

Turant code par mat koodo. Ye lesson ke "barabar 0s aur 1s" wale problems jaisa dikhta hai, par 2 ki jagah 3 tarah ke letters ke saath. Lesson ki trick 2 counts ko 1 number me badal deti thi, `+1` aur `-1`. 3 counts ke saath 1 number kaafi nahi, aur ye kyun hai, yahi problem ka bada hissa hai.

- **String.** Letter `i` batata hai ki event `i` kis house ne jeeta: Agni ke liye `a`, Bhoomi ke liye `b`, Chandra ke liye `c`.
- **Stretch.** Events `l` se `r`, lagaataar, kam se kam 1 event.
- **Barabari.** Stretch me `a` ki ginti `b` ki ginti ke barabar hai aur wo `c` ki ginti ke barabar. To har house kam se kam ek baar jeetta hai, aur length 3 ka multiple hai.
- **Jawab.** Kitne `(l, r)` pairs barabari wala stretch dete hain. Alag jagah par same letters wale 2 stretches 2 gine jaate hain.

> **Note:** Interview me substrings ginne se pehle poochho ki "alag" ka matlab kya hai. "Substrings gino" ka matlab "positions gino" bhi ho sakta hai aur "alag strings gino" bhi. Yahan positions hain: `abcabc` me stretch `abc` do baar hai, aur dono gine jaate hain. Alag strings ginna kahin zyada mushkil problem hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n and s -> walk the letters with 3 running counts -> for each prefix, a key
-> add how many earlier prefixes had the same key -> print the 64-bit total
```

### Input ke sawaal

- String kitni lambi? **1 se 2 · 10^5 letters tak.**
- Kaunse letters? **Sirf `a`, `b` aur `c`.** Koi space nahi, koi capital nahi.
- Kya koi house kabhi na jeete, aisa ho sakta hai? **Haan.** Tab kuch bhi barabari wala nahi aur jawab 0 hai.
- Kya string 3 se chhoti ho sakti hai? **Haan.** 1 ya 2 letters ke saath jawab 0 hai.

### Output ke sawaal

- Kya print hota hai? **1 number, ginti.** Ye 0 ho sakti hai.
- Ye kitni badi ho sakti hai? `abcabc...abc` lo. Iske prefixes apni length ko 3 se bhaag dene par remainder 0, 1 ya 2 ke hisaab se 3 groups me bant jaate hain, aur 1 group ke saare prefixes us baat me ek jaise hain jo yahan maayne rakhti hai. Lagbhag `n² / 6` prefix pairs match karte hain. `n = 2 · 10^5` ke liye ye `6666633333` hai, `2^31 - 1 = 2,147,483,647` se zyada. **Ginti ko 64 bits chahiye:** C++ me `long long`, Java me `long`.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch strings haath se ginte hain.

**Example 1:** `bcacbaba` → `5`.

**Kyun ye example?** Isme chhote barabari wale stretches (length 3) bhi hain aur lambe (length 6) bhi, aur wo overlap karte hain: events 3 se 5 aur 4 se 6 me 2 events common hain, aur 1 se 6 ke andar 3 chhote ties hain. Isme ek tie pehle event se bhi shuru hota hai, jo khaali prefix ko test karta hai.

**Example 2:** `aabbcc` → `1`.

**Kyun ye example?** 3 ke kisi stretch me saare 3 houses nahi, par poori string me hain. Tie ka chhote ties ko jod kar bana hona zaroori nahi.

**Example 3:** `ababab` → `0`.

**Kyun ye example?** `a` aur `b` baar baar barabar hote hain, par `c` kabhi nahi jeetta. Jo tareeka sirf "jitne `a` utne `b`" check karta hai wo yahan 9 stretches ginta hai. Jawab 0 hai.

**Example 4:** `abcabc` → `5`.

**Kyun ye example?** Same letters `abc` events 1 se 3 aur 4 se 6 par aate hain, aur dono gine jaate hain. Waise hi `bca` (2 se 4) aur `cab` (3 se 5), aur poori string. Kul 5.

Chalo pehle event se shuru karke Example 1 seedhe tareeke se ginte hain. Har start ke liye stretch badhao aur 3 counters rakho.

- Event 1 se start: `b` (0, 1, 0), `bc` (0, 1, 1), `bca` (1, 1, 1) **tie**, `bcac` (1, 1, 2), `bcacb` (1, 2, 2), `bcacba` (2, 2, 2) **tie**, `bcacbab` (2, 3, 2), `bcacbaba` (3, 3, 2). 2 ties.
- Event 2 se start: `c`, `ca`, `cac`, `cacb`, `cacba`, `cacbab` counts (2, 2, 2) ke saath **tie**, `cacbaba`. 1 tie.
- Event 3 se start: `a`, `ac`, `acb` (1, 1, 1) **tie**, `acba`, `acbab`, `acbaba`. 1 tie.
- Event 4 se start: `c`, `cb`, `cba` (1, 1, 1) **tie**, `cbab`, `cbaba`. 1 tie.
- Events 5 se 8 tak ke starts: `baba` aur uske tukdon me kabhi `c` nahi. 0 ties.

Kul `2 + 1 + 1 + 1 = 5`.

Ab prefix counts ki madad se tie ke 2 ends par counts dekho. Pehle `j` letters me counts `ca`, `cb`, `cc` maano, aur khaali prefix `j = 0` ke liye saare 3 zero.

| j | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| letter | - | b | c | a | c | b | a | b | a |
| (ca, cb, cc) | (0, 0, 0) | (0, 1, 0) | (0, 1, 1) | (1, 1, 1) | (1, 1, 2) | (1, 2, 2) | (2, 2, 2) | (2, 3, 2) | (3, 3, 2) |
| (ca - cb, cb - cc) | (0, 0) | (-1, 1) | (-1, 0) | (0, 0) | (0, -1) | (-1, 0) | (0, 0) | (-1, 1) | (0, 1) |

Events 3 se 5 wala tie prefix 2 se prefix 5 tak chalta hai. Prefix 2 ke counts (0, 1, 1) hain aur prefix 5 ke (1, 2, 2): har count theek 1 badha. Aur aakhri row dono par `(-1, 0)` hai. Yahi pattern hai.

Observations:

- **Stretch tab barabari wala hai jab saare 3 counts barabar badhein.** Events `l + 1` se `r` me `ca[r] - ca[l]` letters `a` hain, aur isi tarah baaki. Barabari ka matlab `ca[r] - ca[l] = cb[r] - cb[l] = cc[r] - cc[l]`.
- **Barabar badhna matlab barabar differences.** Terms ko idhar udhar karo: `ca[r] - cb[r] = ca[l] - cb[l]` aur `cb[r] - cc[r] = cb[l] - cc[l]`. To pair `(ca - cb, cb - cc)` dono ends par same hai.
- **Aur ulta bhi.** Agar prefixes `l < r` par pair same hai, to `a` aur `b` barabar badhe, aur `b` aur `c` barabar badhe, to saare 3 barabar badhe. Stretch khaali nahi hai, to har ek kam se kam 1 badha. To **same key wale prefixes ka har pair theek 1 barabari wala stretch hai.**
- **To jawab hai "barabar keys ke pairs".** Lesson wali hi ginti: har prefix ke liye jodo ki kitne pichhle prefixes ki uski key thi.

Table par check karo: key `(0, 0)` prefixes 0, 3, 6 par aati hai: 3 pairs, ties 1 se 3, 4 se 6 aur 1 se 6. Key `(-1, 0)` prefixes 2 aur 5 par: 1 pair, tie 3 se 5. Key `(-1, 1)` prefixes 1 aur 7 par: 1 pair, tie 2 se 7. Baaki ek ek baar aati hain. `3 + 1 + 1 = 5`.

**Pehle ek galat raasta.** Lesson ne "jitne vowels utne consonants" ko 1 number me badla tha: ek tarah ke liye `+1`, doosri ke liye `-1`, aur barabar prefix values dhoondho. Chalo 1 difference ke saath wahi karte hain: key `= ca - cb`. Example 3, `ababab`, par prefix values `0, 1, 0, 1, 0, 1, 0` hain. Value 0 4 baar aati hai aur 1 3 baar, to hum `6 + 3 = 9` ginte hain. **Lekin ye galat jawab hai!** Jawab 0 hai, kyunki `c` kabhi nahi jeetta. Key `ca - cb` sirf "jitne `a` utne `b`" kehti hai, aur `c` ke baare me kuch nahi. **Seekh: key me har shart honi chahiye. `k` tarah ke letters ko balance karna ho to `k - 1` differences chahiye; 2 tarah ke liye 1 number, 3 tarah ke liye ek pair.**

**Ek doosra galat raasta.** Kya pair ko kisi aur tareeke se 1 number me daba sakte hain? Jod try karo: `(ca - cb) + (cb - cc) = ca - cc`. Example 3 par ye `ca - 0` hai, jo 0, 1, 1, 2, 2, 3, 3 badhta hai: prefixes 1 aur 2, phir 3 aur 4, phir 5 aur 6 par barabar values, to ye 3 ginta hai. **Lekin ye galat jawab hai!** `b` (event 2) jaise stretches me `a` aur `c` barabar hain (dono 0) par 1 `b` hai. Jod ne jaankari kho di. **Seekh: 2 numbers ko 1 me milana tabhi safe hai jab koi 2 alag pairs same result na dein. Jod aisa nahi hai; pair, ya dhyaan se kiya packing, aisa hai.**

### Brute force

Seedha tareeka wahi hai jo humne haath se kiya:

```
ans = 0
for l = 1 .. n:
    a = b = c = 0
    for r = l .. n:
        add 1 to the counter of s[r]
        if a == b and b == c: ans += 1
print ans
```

Ye saaf taur par sahi hai: ye har non-empty stretch ek baar dekhta hai, aur counters us stretch ke exact counts hain. `ans` 64-bit hai.

Ye kitna dheema hai? `n(n + 1) / 2` stretches hain. `n = 2 · 10^5` ke liye ye lagbhag `2 · 10^10` steps hain. C++ version hamari machine par 1 second ki limit ke saamne lagbhag 25 seconds leta hai. Hum wo lengths chhod sakte hain jo 3 ka multiple nahi, par usse kaam sirf 3 se bhaag hota hai, aur `7 · 10^9` steps phir bhi bahut zyada hain. Chhote tests ke liye ye achha checker hai.

Barbaadi kahan hai? Fixed end ke liye hum har start try karte hain, par shart theek batati hai ki start ki key kya honi chahiye. Agar hum key ke hisaab se prefixes gin sakein, to har end O(1) ka hai.

### Optimal

Letters par ek baar chalo, 3 counts rakho, aur ek map rakho jo har key se un prefixes ki ginti tak le jaaye jinki wo key thi.

**Step 1.** Khaali prefix map me daalo: key `(0, 0)` ek baar dekhi hui. Ye tie ko pehle event se shuru hone deti hai.

**Step 2.** Har letter par uska count badhao, aur key `(ca - cb, cb - cc)` nikaalo.

**Step 3.** Is key wala har pichhla prefix yahan khatam hone wala 1 barabari wala stretch band karta hai. To is key ki map wali ginti jawab me jodo.

**Step 4.** Phir is key ki map wali ginti me 1 jodo: current prefix ab aage aane wale letters ke liye pichhla prefix hai.

**Step 5.** Jawab print karo.

Steps 3 aur 4 ka kram maayne rakhta hai. Pehle jodna aur baad me store karna matlab koi prefix khud se pair nahi hota, jo ek khaali stretch hota.

**Pair ko key kaise banaayein?** Python me tuple `(d1, d2)` dictionary ki achhi key hai. C++ me `unordered_map` ke paas `pair` ka hash pehle se nahi hota, aur Java me boxed pair object dheema hai aur use `equals` aur `hashCode` chahiye. Aam raasta hai pair ko 1 `long` me **pack** karna.

Dono differences `-n` aur `n` ke beech hain. `W = 2n + 1` aur `key = d1 · W + d2` lo. Kya ye one-to-one hai? Maan lo 2 pairs same key dete hain: `d1 · W + d2 = e1 · W + e2`. Tab `(d1 - e1) · W = e2 - d2`. Right side `-2n` aur `2n` ke beech hai, size me `W` se chhoti. Itna chhota `W` ka multiple 0 hi hona chahiye, to `d1 = e1` aur phir `d2 = e2`. To alag pairs ko hamesha alag keys milti hain.

Key kitni badi ho sakti hai? Lagbhag `n · W`, yaani `2 · 10^5 · 4 · 10^5 = 8 · 10^10`. Ye `2^31 - 1` se aage hai, to **key bhi `long long` (C++) ya `long` (Java) hai**, aur `W` bhi, taaki `d1 · W` 64 bits me nikle.

Hamara reference code Python me bhi key pack karta hai, taaki saare 3 languages same steps chalaayein. Example 1 me `n = 8`, to `W = 17`.

| j | letter | (d1, d2) | key = d1 · 17 + d2 | is key wale pichhle | ans |
|---|---|---|---|---|---|
| 0 | - | (0, 0) | 0 | - | 0 |
| 1 | b | (-1, 1) | -16 | 0 | 0 |
| 2 | c | (-1, 0) | -17 | 0 | 0 |
| 3 | a | (0, 0) | 0 | 1 | 1 |
| 4 | c | (0, -1) | -1 | 0 | 1 |
| 5 | b | (-1, 0) | -17 | 1 | 2 |
| 6 | a | (0, 0) | 0 | 2 | 4 |
| 7 | b | (-1, 1) | -16 | 1 | 5 |
| 8 | a | (0, 1) | 1 | 0 | 5 |

`j = 6` par key 0 prefixes 0 aur 3 par dekhi ja chuki hai, to event 6 par 2 ties khatam hote hain: events 1 se 6 aur events 4 se 6. Jawab 5 hai, jaise haath se aaya.

Ab Example 3, `ababab`. `W = 13`. Pairs `(0, 0)`, `(1, 0)`, `(0, 1)`, `(1, 1)`, `(0, 2)`, `(1, 2)`, `(0, 3)` chalte hain. Har `b` `d2 = cb - cc` ko 1 upar dhakelta hai, aur `cc` kabhi pakad nahi paata, to koi pair repeat nahi hota aur jawab 0 hai. Pair ka doosra number theek wahi hai jo 1-difference wali key ne phenk diya tha.

> **Note:** Hash map me negative keys theek hain. Differences ko non-negative banane ke liye shift karne ki zaroorat nahi, jaisa array index ke liye karte. `long` se `int` ke map ko sign se farak nahi padta.

**C++.**

```cpp
long long W = 2LL * n + 1;
unordered_map<long long, int> seen;
seen[0] = 1;
long long ca = 0, cb = 0, cc = 0, ans = 0;
for (int i = 0; i < n; i++) {
    if (s[i] == 'a') ca++;
    else if (s[i] == 'b') cb++;
    else cc++;
    long long key = (ca - cb) * W + (cb - cc);
    int before = 0;
    auto it = seen.find(key);
    if (it != seen.end()) before = it->second;
    ans += before;
    seen[key] = before + 1;
}
cout << ans << '\n';
```

`2LL * n` `W` ko shuru se `long long` banata hai. `int` me `2 * n + 1` ki value khud fit ho jaati, par tab product `(ca - cb) * W` aas paas ke types par tika hota; sab kuch `long long` rakhne se shak khatam. Har key ke prefixes ki ginti zyada se zyada `n + 1` hai, to map ki values ke liye `int` kaafi hai; sirf jod `ans` ko 64 bits chahiye.

**Java.**

```java
long W = 2L * n + 1;
HashMap<Long, Integer> seen = new HashMap<>();
seen.put(0L, 1);
long ca = 0, cb = 0, cc = 0, ans = 0;
for (int i = 0; i < n; i++) {
    char ch = s.charAt(i);
    if (ch == 'a') ca++;
    else if (ch == 'b') cb++;
    else cc++;
    long key = (ca - cb) * W + (cb - cc);
    int before = seen.getOrDefault(key, 0);
    ans += before;
    seen.put(key, before + 1);
}
System.out.println(ans);
```

`seen.put(0L, 1)` `long` literal use karta hai, kyunki keys `Long` hain. `getOrDefault` abhi tak na dekhi key ke liye 0 lautata hai, jo `null` check bachata hai. Counts `ca`, `cb`, `cc` `long` hain taaki `(ca - cb) * W` ek `long` product ho.

**Ye sahi kyun hai?** Humne dikhaya ki 2 prefixes `l < r` ki key tabhi same hai jab events `l + 1` se `r` barabari wale hain. To barabari wale stretches aur same key wale prefix pairs ek-ek karke milte hain. Jab hum prefix `r` par pahunchte hain, map har key ke liye prefixes `0..r - 1` me se us key walon ki ginti rakhta hai. `r` ki key ke liye wo ginti jodna har pair `(l, r)` ko uske bade end par ek baar ginta hai. Saare `r` par har pair theek ek baar gina jaata hai.

**Complexity ke dabbe.** Brute force O(n²) hai. Behtar kya ho sakta hai? Letters ko sort karna stretches tod deta. Binary search ko kuch monotone chahiye, aur keys monotone nahi. O(n) matlab 1 pass aur har letter par O(1) kaam, aur hash map average me theek yahi deta hai. Hum O(n) se behtar nahi kar sakte, kyunki har letter jawab badal sakta hai aur use padhna hi padega.

## Code likho

Agar upar ki table saaf hai, to code chhota hai. Pehle sanity checks:

- Kya map key 0, khaali prefix, ek baar dekhi hui ke saath shuru hota hai?
- Kya key dono differences, `ca - cb` aur `cb - cc`, se bani hai?
- Kya `W = 2n + 1` hai (1000 jaisa kuch chhota nahi), aur kya wo 64-bit hai?
- Kya ginti current prefix store karne se **pehle** judti hai?
- Kya `ans` 64-bit hai?
- C++ me kya lookup `find` se hota hai, ya kya theek hai ki `seen[key]` ek 0 entry bana de? (Yahan theek hai, kyunki hum ye key turant baad store karte hi hain.)

**Input size ke baare me.** String me zyada se zyada 2 · 10^5 letters hain, lagbhag 200 KB. C++ ise `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` ke baad `cin >> s` se padhta hai. Java chhoti `In` class (`StringTokenizer` ke saath ek `BufferedReader`) use karta hai, jiska `next()` poori string ko 1 token ki tarah lautata hai. Output 1 number hai.

**Hash map ke baare me.** Zyada se zyada `n + 1` alag keys hain. C++ me `seen.reserve(2 * n + 2)` rehashing se bachata hai. Java me `HashMap<Long, Integer>` har key aur value ko box karta hai, par 4 · 10^5 operations phir bhi 100 ms se kaafi kam lete hain. Pair se indexed array option nahi: pair ki lagbhag `(2n + 1)²` sambhav values hain, lagbhag 1.6 · 10^11.

**Brute force ke saath test karo.** Packing par bharosa karne se pehle ek stress test chalao: ek chhota script 1 se 12 letters ki random strings banata hai, har ek par fast hal aur brute force chalata hai, aur pehle farak par rukta hai. Ye khaali prefix ka na hona ya 1-difference wali key kuch hi koshishon me pakad leta hai. Ye 1000 ka packing factor **nahi** pakdega, kyunki chhoti strings dono differences ko nanha rakhti hain. Us bug ko jaan-boojh kar 1 letter ki lambi run chahiye. Uska sabse chhota case ye hai: 1000 letters `c` aur phir 1 `a`. Unke baad counts `(1, 0, 1000)` hain, pair `(1, -1000)` hai, aur `1 · 1000 + (-1000) = 0`, khaali prefix ki key. To packed hal us string me 1 tie ginta hai jisme ek bhi nahi. Hidden tests me ye case hai, aur 2000 tak barabar letters ki runs wali strings bhi.

[[code-tabs]]

C++ aur Java code step by step milte hain: padho, `W` set karo, map ko key 0 se shuru karo, 1 loop jo count badhata hai, key banata hai, jodta hai, aur store karta hai, phir print. C version me built-in map nahi, to wo ek chhoti open-addressing table use karta hai: key ka hash ek slot chunta hai, aur doosri key wala bhara slot agle par chala jaata hai. JavaScript `Map` use karta hai. Uske numbers 64-bit floats hain, lagbhag 9 · 10^15 tak ke poore numbers ke liye exact; hamari keys size me lagbhag 8 · 10^10 se neeche aur jawab lagbhag 7 · 10^9 se neeche rehte hain, to saade numbers safe hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. 3 counts, packed key, aur wo map dekho jo ginta hai ki har key kitne prefixes me aayi.

[[visual:three-houses-dry-run]]

8 events ke baad keys -16, -17, 0, -1, -17, 0, -16, 1 hain. Key 0 do baar waapas aati hai aur pehle 1, phir 2 pichhle prefixes paati hai; keys -17 aur -16 ek ek baar waapas aati hain. `1 + 1 + 2 + 1 = 5`.

**Time complexity:** O(n): 1 pass, har letter par average O(1) map lookup aur store ke saath. `n = 2 · 10^5` ke liye ye lagbhag `4 · 10^5` map operations hain, brute force ke lagbhag `2 · 10^10` steps ke saamne.

**Space complexity:** Map ke liye O(n), jo zyada se zyada `n + 1` keys rakhta hai.

Dilchasp observations:

- **`k` tarah ke balance ko `k - 1` differences chahiye.** 2 tarah (vowels aur consonants, odd aur even) ko 1 number chahiye. 3 tarah ko ek pair. 26 letters sab barabar ho to 25 numbers chahiye, aur tab ek vector key, ya uska hash.
- **Barabar badhna barabar differences hai.** "Saare counts utne hi badhe" wahi hai jo "counts ke beech har difference wahi raha". Ye stretch par shart ko uske 2 ends par shart me badal deta hai.
- **Pair ko 1 number me safely pack kiya ja sakta hai.** `d1 · W + d2`, jahan `W` `d2` ki range se bada ho, one-to-one hai. Bahut chhota `W` 2 pairs ko ek key de deta hai, aur bug sirf 1 letter ki lambi runs par dikhta hai.
- **Barabari wale stretches ki length 3 se divisible hai.** Ye key se apne aap aata hai, to code ko kabhi ise check nahi karna padta.
- **Ginti bahut badi ho sakti hai.** `abcabc...` ke liye lagbhag `n² / 6`. Prefixes ke saare pairs par ginti wale problems ko default se 64 bits chahiye.

Humne kaise test kiya:

- Brute force, har start ko badha kar, ne har chhota test check kiya.
- Pehle event se shuru hone wala tie, samples aur edge tests me, bina khaali prefix wale map ko pakadta hai.
- Sirf `a` aur `b` wali strings, jaise `ababab`, 1 difference wali key ko pakadti hain.
- Jo string 1000 letters `c` aur phir ek `a` se shuru hoti hai wo pair `(1, -1000)` banati hai, jo 1000 ke factor ke saath `(0, 0)` wali key me pack hota hai. 1 letter ki lambi runs wali strings bhi ise pakadti hain.
- Length 2 · 10^5 ki `abcabc...` me 6666633333 ties hain, jo `int` ginti ko pakadta hai.
- 2 · 10^5 letters O(n²) search ko pakadte hain.

Aam galtiyan:

- Sirf `ca - cb` ki key, ya sirf `ca - cc` ki.
- Aisi key jo 2 differences ko is tarah jodti ya guna karti hai ki wo one-to-one na rahe.
- `2n + 1` se chhote factor ke saath packing, ya 32-bit `int` me packing, jo overflow hoti hai.
- Map ko khaali shuru karna, jo pehle event se shuru hone wala har tie chhod deta hai.
- Current prefix ko uski ginti jodne se pehle store karna, jo prefix ko khud se pair kar deta hai.
- Jawab ko `int` me rakhna.

Is chapter ke related problems: `equal-vowel-consonant-stretches` (2 tarah wala version, har prefix par 1 number ke saath), `equal-odd-even-stretches` (numbers par wahi 2 tarah ka balance) aur `longest-all-even-letters` (bitmask key me pack ki gayi 26 letters ki shart).

Interview follow-ups:

- **Agar ginti ki jagah sabse lamba barabari wala stretch chahiye to?** Count ki jagah har key ka pehla prefix index store karo, aur sabse bada `j - first[key]` lo.
- **Agar 4 houses hon to?** 3 differences use karo, `(ca - cb, cb - cc, cc - cd)`, aur unhe usi idea se pack karo: `((d1 · W) + d2) · W + d3`. `n = 2 · 10^5` ke saath ye lagbhag `3 · 10^16` hai, phir bhi `2^63` se neeche.
- **Agar "barabari" ka matlab Agni aur Bhoomi barabar, aur Chandra kitna bhi ho to?** Tab 1 difference, `ca - cb`, bilkul sahi hai: ye upar wala galat raasta hai, jaan-boojh kar use kiya hua.
- **Agar counts kisi ratio me hone chahiye, jaise `b` se do guna `a`?** Difference ki tarah `ca - 2 · cb` use karo. Badhne par koi bhi linear shart ek linear key par shart ban jaati hai.
- **Agar `s` ke bahut se substrings ke liye jawab dena ho, har ek ek sawaal "`s[l..r]` ke andar kitne ties"?** Uske liye 1 map se zyada chahiye: offline tareeke jaise sawaalon ko sort karna, ya Mo's algorithm. Interview me batane layak, code karne layak nahi.

**Revision card:** key `= (ca - cb, cb - cc)`, 64 bits me `d1 · (2n + 1) + d2` ki tarah packed; map key → count, key 0 ek baar dekhi hui se shuru; har letter par `map[key]` jodo, phir use badhao; O(n); 64-bit jawab.

**Jab ek stretch par kai counts barabar rehne chahiye, to "sab utne hi badhe" ko "unke differences nahi badle" me badlo, aur differences ke pair ko key banne do.**
