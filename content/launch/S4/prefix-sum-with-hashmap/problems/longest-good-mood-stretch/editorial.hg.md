## Samasya

**`n` dinon ki ek diary di hai, har din `G` (achha) ya `B` (bura). Lagaataar dinon ke us sabse lambe stretch ki length print karo jisme bure dinon se strictly zyada achhe din hon, ya 0 agar aisa koi nahi.**

```
Input:
10
BBGBBGGBGB

Output:
7
```

Din 3 se 9 hain `G B B G G B G`: 4 achhe din aur 3 bure din, to wo khush hain. 8 ya zyada dinon ke kisi stretch me bure se zyada achhe din nahi, to answer 7 hai.

## Samasya samjho

Turant code par mat koodo. "Strictly zyada" shabd is problem ka dil hain, aur answer ek length hai, ginti nahi. Chalo dono ko saaf karte hain.

**Letters ko numbers banao.** Achhe din ke liye `+1` aur bure din ke liye `-1` likho. Tab stretch ka total (achhe din) − (bure din) hai. Stretch **theek tab khush hai jab uska total kam se kam 1 ho**, yaani 0 se bada. Total 0 tie hai: jitne achhe utne bure, aur tie khush nahi.

Sample 1 ke liye:

| day | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| mood | B | B | G | B | B | G | G | B | G | B |
| value | -1 | -1 | +1 | -1 | -1 | +1 | +1 | -1 | +1 | -1 |

Din 3 se 9 ka jod `+1 - 1 - 1 + 1 + 1 - 1 + 1 = 1` hai, jo 0 se bada hai. Khush.

**Kya print hota hai.** Sirf sabse lambe khush stretch ki length. Wo kahan hai ye nahi, kitne hain ye nahi. Agar koi stretch khush nahi (har din bura), to answer 0 hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n and s -> walk the days once, keeping a balance and something small -> print 1 length
```

> **Note:** Interview me zor se poochho "strictly zyada, ya kam se kam barabar?". 2 versions ko alag lookups chahiye (`pre - 1` banaam `pre`), aur `GBGB` jaisi diary par wo alag answers dete hain: 3 banaam 4.

### Input ke sawaal

- Kitne din? **1 se 2 · 10^5 tak.**
- Kaun se letters? **Sirf `G` aur `B`.** Aur kuch nahi, string ke andar koi space nahi.
- Kya saare din same ho sakte hain? **Haan.** Saare `G` se `n` milta hai; saare `B` se 0.
- Kya koi order hai? **Nahi.** Achhe aur bure din kisi bhi pattern me aate hain.

### Output ke sawaal

- Kya print hota hai? **1 integer, 0 se `n` tak ki length.**
- Ye 0 kab hai? **Theek tab jab har din `B` ho.** Ek akela `G` din pehle se length 1 ka khush stretch hai.
- Kya 64 bits chahiye? **Nahi.** Ye zyada se zyada 2 · 10^5 hai, aur balance -2 · 10^5 aur 2 · 10^5 ke beech hai. Har jagah `int` kaafi hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch diaries haath se hal karte hain.

**Example 1:** Sample 1, `BBGBBGGBGB` → `7`.

**Kyun ye example?** Diary ka balance kabhi 0 se upar nahi jaata: poori diary dukhi hai, aur din 1 se shuru hone wala har stretch bhi. Sabse achha stretch beech me hai aur din 2 ke baad shuru hota hai. Hal ka chatur hissa isi case ke liye hai.

**Example 2:** `GGBBBGG` → `7`.

**Kyun ye example?** Poori diary khush hai (4 achhe banaam 3 bure), jabki beech me 3 bure dinon ki lagaataar run hai. Ye aasan case test karta hai: jab ab tak ka total 0 se upar ho, to answer ab tak ke saare din hain.

**Example 3:** `BBB` → `0`.

**Kyun ye example?** Kuch bhi khush nahi. Program ko 0 print karna hai, crash nahi hona aur negative length print nahi karni.

**Example 4:** `GBGB` → `3`.

**Kyun ye example?** Poori diary tie hai: 2 achhe, 2 bure. Tie khush nahi, to answer 3 hai: din 1 se 3, `GBG`, 2 achhe aur 1 bure ke saath. (Din 2 se 4, `BGB`, me 1 achha aur 2 bure hain, to wo khush nahi.) Jo hal ties maan leta hai wo 4 print karta hai.

Chalo din 1 se shuru karte hain aur Example 1 haath se, dheere wale tareeke se karte hain. Pehla din `l` fix karo aur running balance ke saath right badhao; wo sabse lamba stretch yaad rakho jiska balance 0 se upar ho.

- `l = 1`: balances `-1, -2, -1, -2, -3, -2, -1, -2, -1, -2`. Kabhi 0 se upar nahi.
- `l = 2`: `-1, 0, -1, -2, -1, 0, -1, 0, -1`. Kabhi 0 se upar nahi.
- `l = 3`: `1` (length 1), `0`, `-1`, `0`, `1` (length 5, din 3 se 7), `0`, `1` (length 7, din 3 se 9), `0`. Best 7.
- `l = 4` aur aage: inme se har stretch 7 se chhota hai, to koi use hara nahi sakta.

Answer 7 hai. 10 dinon ke liye ye bahut kaam hai, aur yahi brute force dikhata hai.

Observations:

- **Khush matlab total ≥ 1.** `+1` aur `-1` values ke saath "strictly zyada achhe" hai "total > 0".
- **Balance har din theek 1 hilta hai.** Achhe din 1 upar aur bure din 1 neeche. Ye kabhi koodta nahi.
- **Sabse lamba ka sawaal, ginti nahi.** Har end din ke liye hume sabse pehla mumkin start chahiye, har start nahi.
- **Prefix totals stretch ko farak bana dete hain.** Maano `pre[0] = 0` aur `pre[i]` din 1 se `i` ka total. Stretch `l..r` khush hai jab `pre[r] - pre[l - 1] > 0`, yaani `pre[l - 1] < pre[r]`.

**Pehle ek galat raasta.** Is chapter ki seekh hai "theek `k` total wala sabse lamba stretch: har prefix ka pehla index rakho, `pre - k` dhoondho". To koi `pre - 1` dhoondhta hai, "kyunki total 1 hona chahiye". Example 2, `GGBBBGG`, par prefixes `1, 2, 1, 0, -1, 0, 1` hain. Din 7 par `pre = 1`, aur `pre - 1 = 0` pehli baar index 0 par aata hai (khaali prefix): length 7. Yahan theek. Par diary `GGG` par prefixes `1, 2, 3` hain, aur din 3 par `pre - 1 = 2` ka lookup din 2 deta hai: length 1. **Lekin ye galat jawab hai!** Poori diary `GGG` ka total 3 hai, jo 0 se zyada hai, to answer 3 hai. Hume theek 1 ka total nahi chahiye; 1 ya usse zyada ka koi bhi total khush hai. **Seekh: "kam se kam" aur "theek" alag sawaal hain. Wo sabse pehla prefix dhoondho jo kaafi chhota ho, wo nahi jo theek barabar ho.**

### Brute force

Haath wali ginti hi brute force hai. `l` fix karo, `r` ko `l` se `n` tak running balance ke saath chalao, aur 0 se upar balance wala sabse lamba `r - l + 1` rakho.

```
best = 0
for l = 1 .. n:
    bal = 0
    for r = l .. n:
        bal = bal + (s[r] == 'G' ? 1 : -1)
        if bal > 0: best = max(best, r - l + 1)
print best
```

Ye saaf sahi hai: har stretch ek baar dekha jaata hai, aur check ke waqt `bal` uska exact balance hai.

Ye kitna dheema hai? Andar ki line `n(n + 1) / 2` baar chalti hai: `n = 2 · 10^5` ke liye lagbhag `2 · 10^10`. Hamara C++ version sabse bade tests par 1 second limit ke saamne 17 seconds se zyada leta hai. Chhoti diaries ke liye ye achha checker hai.

Barbaadi kahan hai? Har end `r` ke liye brute force har start try karta hai. Par hume sirf **sabse pehla** kaam karne wala start chahiye. Agar har `r` ke liye wo start seedha mil jaaye, to 1 pass kaafi hoga.

### Optimal

Fixed end `r` ke liye hume `0..r - 1` me sabse chhota index `j = l - 1` chahiye jisme `pre[j] < pre[r]` ho. Tab stretch `j + 1..r` hai aur uski length `r - j` hai. 2 cases hain.

**Case 1: `pre[r] > 0`.** Tab `j = 0` chalta hai, kyunki `pre[0] = 0 < pre[r]`. Index 0 sabse chhota mumkin `j` hai, to `r` par khatam hone wala sabse achha stretch din 1 se `r` tak saare din hain: length `r`. Koi lookup nahi chahiye.

**Case 2: `pre[r] ≤ 0`.** Ab `pre[0] = 0` kaafi chhota nahi. Hume sabse pehla `j` chahiye jisme `pre[j] ≤ pre[r] - 1`. Yahan mukhya baat hai:

> **Note:** Prefix 0 se shuru hota hai aur har din theek 1 hilta hai. 0 se `pre[r]` ke neeche ki kisi bhi value tak jaane ke liye use pehle `pre[r] - 1` se guzarna padta hai. To **pehli baar jab prefix `pre[r]` se neeche hota hai, wo `pre[r] - 1` ke barabar hota hai.** Matlab 1 lookup, `pre[r] - 1` ka pehla index, sabse pehla achha start dhoondh leta hai. Agar `pre[r] - 1` kabhi aaya hi nahi, to koi pehle ka prefix `pre[r]` se neeche nahi, aur `r` par koi khush stretch khatam nahi hota.

Theek kyun? Maano kisi `j` me `pre[j] < pre[r]` hai, aur aisa pehla `j` dekho. Usse pehle ke har index ka prefix kam se kam `pre[r]` hai. `j` me aane wale kadam ne prefix ko 1 badla, `≥ pre[r]` wali value se `< pre[r]` wali value tak. Iska ek hi tareeka hai `pre[r]` se `pre[r] - 1`. To `pre[j] = pre[r] - 1`, aur `j` us value wala pehla index hai.

**To hum ek map `first` rakhte hain** jo prefix value ko us pehle index se jodta hai jahan wo aayi, `{0: -1}` se shuru. (0-based dinon ke saath khaali prefix index -1 par baithta hai, to din 0 se din `i` tak ke stretch ki length `i - (-1) = i + 1` hai.) Har din `i` ke liye:

1. `pre` update karo;
2. agar `pre > 0`, to `best = i + 1`;
3. warna agar `pre - 1` `first` me hai, to `best = max(best, i - first[pre - 1])`;
4. `first[pre] = i` store karo **sirf agar `pre` nayi hai**.

Step 4 pehla index rakhta hai. Use baad ke indexes se overwrite karna har stretch ko baad me shuru karta, aur isliye chhota.

Chalo Example 1, `BBGBBGGBGB`, ko 0-based din `i` ke saath chalate hain:

| i | mood | pre | case | lookup | length | best | new entry |
|---|---|---|---|---|---|---|---|
| start | - | 0 | - | - | - | 0 | 0 at -1 |
| 0 | B | -1 | 2 | first[-2]: none | - | 0 | -1 at 0 |
| 1 | B | -2 | 2 | first[-3]: none | - | 0 | -2 at 1 |
| 2 | G | -1 | 2 | first[-2] = 1 | 1 | 1 | - |
| 3 | B | -2 | 2 | first[-3]: none | - | 1 | - |
| 4 | B | -3 | 2 | first[-4]: none | - | 1 | -3 at 4 |
| 5 | G | -2 | 2 | first[-3] = 4 | 1 | 1 | - |
| 6 | G | -1 | 2 | first[-2] = 1 | 5 | 5 | - |
| 7 | B | -2 | 2 | first[-3] = 4 | 3 | 5 | - |
| 8 | G | -1 | 2 | first[-2] = 1 | 7 | 7 | - |
| 9 | B | -2 | 2 | first[-3] = 4 | 5 | 7 | - |

Answer 7 hai: `i = 8` par stretch index 1 ke theek baad shuru hota hai, to wo 0-based me din 2 se 8 hai, diary me din 3 se 9. ✓

Aur Example 2, `GGBBBGG`: prefixes `1, 2, 1, 0, -1, 0, 1` hain. `i = 0, 1, 2` par prefix 0 se upar hai, to `best` 1, 2, 3 banta hai. `i = 3` par prefix 0 hai: hum `first[-1]` dhoondhte hain, abhi nahi hai. `i = 4` par prefix -1 hai: `first[-2]`, nahi hai. `i = 5` par prefix 0 hai: `first[-1] = 4`, length 1. `i = 6` par prefix 1 hai, 0 se upar: `best = 7`. ✓

Example 4, `GBGB`: prefixes `1, 0, 1, 0`. `i = 0` par `best = 1`. `i = 1` par `pre = 0`, `first[-1]` missing hai. `i = 2` par `pre = 1 > 0`, `best = 3`. `i = 3` par `pre = 0`, `first[-1]` ab bhi missing. Answer 3 hai, 4 nahi. ✓

**Ek madadgaar tasveer.** Balance ko pahaadi raaste ki tarah socho: tum din 1 se pehle oonchai 0 par shuru karte ho, achhe din 1 kadam upar chadhte ho aur bure din 1 kadam neeche utarte ho. Dinon ka stretch khush hai jab tum use shuru se zyada oonchai par khatam karo. Din `r` par khade hokar raaste par peeche dekho, wo sabse pehla point dhoondho jo tumhari abhi ki oonchai se neeche tha. Agar tum shuruaati oonchai se upar ho, to wo point khud shuruaat hai. Agar nahi, to raaste ko tumhare neeche jaane ke liye utarna pada, aur wo ek baar me 1 kadam utra, to pehli baar jab wo tumse neeche tha wo theek 1 kadam neeche tha. Map `first` "raasta is oonchai par pehli baar kab pahuncha" ki list hai.

Chalo tasveer ko 1 aur diary par aazmate hain, `BBBBGGB`. Raasta `-1, -2, -3, -4` tak utarta hai, phir `-3, -2` tak chadhta hai, phir `-3` tak utarta hai. Din 6 (`i = 5`) par hum -2 par khade hain. Raasta pehli baar -3 par din 3 (`i = 2`) ko tha, to khush stretch din 4 se 6 hai, `BGG`: length 3. Din 7 par hum -3 par hain, aur pehla -4 `i = 3` par tha: din 5 se 7, `GGB`, length 3. Answer 3 hai. Dhyan do ki akela din 5, ya din 5 se 6, bhi chalte hain, par wo chhote hain; pehla index har end ke liye sabse lamba deta hai.

**Ek doosra galat raasta.** Koi loop likhta hai par har baar `first[pre] = i` use karta hai, "map ko up to date rakhne ke liye". Example 1 par `first[-2]` `i = 3` par 1 se 3 ho jaata hai, phir 5 aur 7. `i = 8` par lookup `8 - 1 = 7` ki jagah `8 - 7 = 1` deta hai. Sirf `first[-3]`, jo `i = 4` par ek baar set hota hai, ab bhi lamba stretch deta hai: `i = 9` par `9 - 4 = 5`. Program 5 print karta hai. **Lekin ye galat jawab hai!** Sabse lambe stretch ke liye hume sabse pehla start chahiye, aur kisi value ka sabse pehla start uska **pehla** index hai. **Seekh: "sabse lamba" ke liye har prefix ka pehla index rakho; "sabse chhota" ke liye aakhri. Store wali line likhne se pehle tay karo kaunsa.**

**C++.**

```cpp
unordered_map<int, int> first;
first[0] = -1;                          // the empty prefix
int pre = 0, best = 0;
for (int i = 0; i < n; i++) {
    pre += (s[i] == 'G') ? 1 : -1;
    if (pre > 0) {
        best = i + 1;                   // all of days 1..i+1
    } else {
        auto it = first.find(pre - 1);  // the first prefix below pre
        if (it != first.end()) best = max(best, i - it->second);
    }
    first.emplace(pre, i);              // does nothing if pre is already there
}
```

`emplace` tabhi insert karta hai jab key nayi ho, jo theek "pehla index rakho" hai. `if (pre > 0)` wali branch pehle aani chahiye: jab `pre > 0` ho to is din ka answer `i + 1` hai, aur koi lookup isse behtar nahi kar sakta.

**Java.**

```java
HashMap<Integer, Integer> first = new HashMap<>();
first.put(0, -1);                       // the empty prefix
int pre = 0, best = 0;
for (int i = 0; i < n; i++) {
    pre += (s.charAt(i) == 'G') ? 1 : -1;
    if (pre > 0) {
        best = i + 1;                   // all of days 1..i+1
    } else {
        Integer j = first.get(pre - 1); // the first prefix below pre
        if (j != null) best = Math.max(best, i - j);
    }
    first.putIfAbsent(pre, i);          // keep the first index
}
```

`putIfAbsent` Java ka "sirf nayi ho to store karo" hai. Yahan `put` use karna doosra galat raasta hai. Key missing ho to `first.get` `null` deta hai, to use karne se pehle hum use test karte hain; `null` ko unbox karna `NullPointerException` throw karega.

**Ye sahi kyun hai?** Har end `r` ke liye algorithm `r` par khatam hone wale khush stretch ka sabse pehla start dhoondhta hai: jab `pre[r] > 0` ho to din 1 se `r` tak saare din (koi start isse pehle nahi ho sakta), aur warna `pre[r] - 1` ke pehle index ke theek baad, jo ±1 wali dalil se `pre[r]` se neeche kisi bhi prefix wala pehla index hai. Sabse lamba khush stretch kisi `r` par khatam hota hai, to saare `r` par maximum lena use dhoondh leta hai.

**Map ki jagah array.** Prefix hamesha `-n` aur `n` ke beech hai, to `pre + n` se indexed size `2n + 1` ka array map ki jagah le sakta hai. Hamare C aur JavaScript solutions yahi karte hain; ye tez hai aur hashing se bachta hai. C++, Java aur Python me hum map rakhte hain kyunki wo is chapter ka general auzaar hai, aur values `±1` na hon tab bhi waise hi kaam karta hai.

**Complexity ke dabbe.** Brute force `O(n^2)` hai. Isse behtar kya ho sakta hai? `O(n log n)` ek sorted structure se aa sakta hai: har `r` ke liye `pre[r]` se neeche wale prefixes me sabse chhota index dhoondho, jaise compressed values par prefix minimum se. Jab steps 1 se bade ho sakte hain tab yahi general tareeka hai. Yahan ±1 steps 1 hash lookup ko us search ki jagah lene dete hain, jo `O(n)` deta hai, aur har din padhne se behtar hum nahi kar sakte.

## Code likho

Agar Example 1 ki table saaf hai, to loop 6 lines ka hai. Pehle sanity checks:

- Kya map `{0: -1}` se shuru hota hai, taaki stretch din 1 se shuru ho sake?
- Kya test `pre > 0` hai, strictly?
- Kya lookup `pre - 1` hai, `pre` nahi?
- Kya value sirf pehli baar aane par store hoti hai?
- Kya length `i - first[pre - 1]` hai, `i - first[pre - 1] + 1` nahi? (Stored index stretch se **pehle** ka din hai.)
- Kya answer 0 se shuru hota hai, taaki saare-`B` wali diary 0 print kare?

**Input padhna.** Diary 2 · 10^5 letters tak ka 1 shabd hai. C++ me `cin >> s` aur Java me `in.next()` use 1 baar me padh lete hain; split karne ko kuch nahi.

**Length, ek baar aur.** 0-based dinon ke saath map stretch se **pehle** wale aakhri din ka index `j` rakhta hai (ya khaali prefix ke liye -1). Stretch din `j + 1` se `i` tak hai, aur uski length `i - j` hai. Example 1 me `i = 8` aur `j = 1` `8 - 1 = 7` din dete hain, jo 0-based me din 2 se 8 hain. `i - j + 1` likhna ek aisa din jodta hai jo stretch me nahi; 1-based soch ke saath `i + 1 - first[pre - 1]` likhna 2 systems ko mila deta hai. 0-based ya 1-based ek baar chuno, aur formula ko haath wali table ki pehli row par check karo.

**Brute force ke saath test karo.** 12 dinon tak ki random diaries ka stress test upar ka har bug kuch hi tries me dhoondh leta hai: ties (`GB`) `>=` pakadte hain, shuru me `GG` jaisi run missing `pre > 0` case pakadti hai, aur dip wali lagbhag koi bhi diary aakhri index rakhna pakadti hai. Jin diaries me `G` aur `B` lagbhag barabar hon wo sabse kaam ki hain, kyunki wo bahut se repeat hone wale prefixes banati hain.

[[code-tabs]]

C++ aur Java code kadam-kadam milte hain: `n` aur diary padho, phir 2 cases aur store-if-new ke saath 1 loop. Python `first.setdefault(pre, i)` use karta hai, jo tabhi store karta hai jab key missing ho. C aur JavaScript map ki jagah "nahi dekha" marker ke saath size `2n + 3` ka array use karte hain, kyunki balance `-n` aur `n` ke beech rehta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Balance, aate hue pehle indexes, aur best length ka badhna dekho.

[[visual:good-mood-dry-run]]

Balance kabhi 0 se upar nahi jaata, to har din lookup use hota hai. Pehla `-2` index 1 par baitha hai, aur din 7 aur 9 ke lookups uspar wapas pahunchte hain, lengths 5 aur phir 7 dete hue. Program 7 print karta hai.

**Time complexity:** `O(n)`: 1 pass, aur har din zyada se zyada 1 lookup aur 1 insert karta hai. `n = 2 · 10^5` ke liye ye lagbhag `4 · 10^5` map operations hain, brute force ke lagbhag `2 · 10^10` steps ke saamne.

**Space complexity:** map ke liye `O(n)` (ya size `2n + 3` ka array).

Dilchasp observations:

- **±1 values ke saath "bure se zyada achhe" hai "total > 0".** Ginti ki bahut si kahaniyan (votes, jeet, mood) yahi ban jaati hain.
- **±1 steps kood nahi sakte.** Isiliye `pre` se neeche ki pehli value hamesha `pre - 1` hai, aur 1 lookup kaafi hai.
- **Poora prefix ek khaas case hai.** Jab `pre > 0` ho, to index -1 par khaali prefix pehle se chalta hai, aur wo sabse pehla start hai.
- **Sabse lamba pehle indexes chahta hai.** Value sirf pehli baar store karo.
- **Ties maayne rakhti hain.** Lookup me `>` aur `>=` 1 se alag hain, aur wo 1 answers badal deta hai.

Humne kaise test kiya:

- Brute force ne har chhoti diary check ki.
- `GB` aur `BG` pairs se bani diaries bahut si ties banati hain, jo `>=` pakadti hain.
- Zyaadatar achhe dinon se shuru hone wali diaries balance ko jaldi 2 aur upar le jaati hain, jo `pre > 0` case chhodna pakadti hain.
- Bure dinon ki gehri ghaati aur phir achhe dinon wali diaries ko kam value ka pehla index chahiye, jo aakhri index rakhna pakadti hain.
- 2 · 10^5 dinon par saare `G` (answer `n`) aur saare `B` (answer 0) 2 chhor check karte hain.
- 2 · 10^5 random din `O(n^2)` walk pakadte hain.

Aam galtiyan:

- Ties maan lena: `pre >= 0` aur `pre - 1` ki jagah `pre` dhoondhna.
- `pre > 0` wala case bhoolna, ya map ko `{0: -1}` ke bina shuru karna.
- Pehle index ko baad walon se overwrite karna.
- Length me 1 jodna: stored index stretch se pehle ka din hai.
- `pre` se neeche ki koi bhi value saari values par loop se dhoondhna, jo `O(n^2)` wapas le aata hai.

Is chapter ke related problems: `longest-zero-total-stretch` (theek 0 total wala sabse lamba stretch, wahi pehle-index wala map), `longest-even-team-line` (ek ±1 diary jahan stretch balanced, yaani tie, hona chahiye, jo case ye problem bahar rakhti hai) aur `longest-target-stretch-signed` (kisi bhi numbers ke liye theek `k` total wala sabse lamba stretch).

Interview follow-ups:

- **Agar values ±1 nahi, koi bhi integers hon, aur positive total wala sabse lamba stretch chahiye?** "`pre` se neeche ki pehli value `pre - 1` hai" wali dalil toot jaati hai. Sorted prefix values par sabse pehle indexes ka prefix minimum rakho, ya ghatte prefixes ka monotonic stack aur binary search use karo: `O(n log n)`.
- **Agar bure dinon se kam se kam `t` zyada achhe din chahiye?** Jab `pre < t` ho to `pre - t` dhoondho, aur jab `pre ≥ t` ho to `i + 1` lo. ±1 wali dalil ab bhi chalti hai: `pre - t + 1` se neeche ki pehli value `pre - t` hai.
- **Agar sirf length nahi, stretch khud chahiye?** Jab bhi `best` sudhre, `l = first[pre - 1] + 2` aur `r = i + 1` (1-based) store karo.
- **Agar diary bahut lambi ho aur memory tang ho?** Sirf 0 se neeche ki values hi kabhi dhoondhi jaati hain, aur balance pehli baar jab kisi negative value par pahunchta hai to wo naya minimum hota hai. To ek list kaafi hai jiski entry `d` wo pehla din hai jab balance `-d` par pahuncha: wo tabhi badhti hai jab balance naya low banaye.
- **Agar sabse lambe ki jagah khush stretches ki ginti chahiye?** Tab har end ke liye chahiye ki kitne pehle ke prefixes `pre` se neeche hain, sirf pehla nahi. Har prefix value ka count rakho aur current value se neeche wale counts ka running total; ±1 steps ke saath wo total har din 1 bucket se badalta hai, to ye `O(n)` hi rehta hai. General values ke liye Fenwick tree chahiye: `O(n log n)`.
- **Agar dinon ka neutral mood `N` bhi ho sakta hai?** Use 0 do. Steps ab -1, 0 ya +1 hain, jo ab bhi kood nahi sakte, to wahi hal chalta hai.

**Revision card:** ±1 balance `pre`; map value → pehla index, `{0: -1}` se shuru; agar `pre > 0` to `i + 1` lo, warna `i - first[pre - 1]` try karo; sirf nayi values store karo; `O(n)`.

**Jab steps ±1 hon, prefix koi value chhod nahi sakta, aur ye "sabse pehla prefix jo kaafi chhota ho" ko 1 hash lookup bana deta hai.**
