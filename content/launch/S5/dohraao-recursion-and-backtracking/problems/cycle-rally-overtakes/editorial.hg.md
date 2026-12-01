## Samasya

**Riders ek-ek karke, `g` seconds ke antar par nikalte hain, aur ek jaisi raftaar se `D` km chalate hain. Sadak par overtakes gino; kisi ko theek finish line par pakadna nahi gina jaata. `10^5` tak riders.**

```text
Input        Output
4 60 10      3
200 180 195 170
```

Finish seconds 2000, 1860, 2070 aur 1880 hain. Rider 2 rider 1 ko paar karta hai, aur rider 4 riders 1 aur 3 ko: 3 overtakes.

## Samasya samjho

Turant code par mat koodo. Ye revision ki samasya hai, aur kahani apne tools achhe se chhupati hai. Yahan koi "sort" ya "pairs" nahi kehta. To pehle limits padho: **`10^5` riders** tak. Har jodi jaanchna lagbhag `5 · 10^9` checks hai, bahut dheema. Ye `O(n log n)` idea ki taraf ishaara hai. Aur sawaal "baad wala kitni baar pehle wale se aage nikalta hai?" **kram** ka sawaal hai. Is module ke do tools fit hote hain: pehle thoda sa **tark** jo overtakes ko ginne layak cheez me badle, phir **merge sort** jo use gine.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan teen sawaal sab kuch tay karte hain: "kya do riders ek doosre ko do baar paar kar sakte hain?", "agar wo ek hi second par pahunchein to?" aur "jawab kitna bada ho sakta hai?"

Chalo statement ko uske **key hisson** me todte hain:

- Rider `k` (1 se ginte hue) second `(k − 1) · g` par **shuru** karta hai. List me baad matlab **baad me shuru**.
- Har rider poori `D` km par **ek jaisi raftaar**, `p_k` seconds per km, rakhta hai.
- To rider `k` `f_k = (k − 1) · g + D · p_k` par **finish** karta hai.
- **Overtake** matlab baad me shuru karne wala pehle shuru karne wale ko **sadak par** paar kare.
- **Ek hi second** par pahunchna overtake **nahi** hai.
- Ginti lagbhag **`5 · 10^9`** ho sakti hai, `2^31` ke paar.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
long long sortCount(vector<long long>& f, int lo, int hi) {
    // one rider: no overtakes, already sorted
    // count inside the left half, count inside the right half (leap of faith)
    // merge the two sorted halves, counting the pairs across them
    // return left + right + across
}
```

Har line abhi nahi pata. Asal me abhi ye bhi nahi pata ki finish times ko sort karne ka overtakes se **kya** lena-dena hai. Chalo pehle wahi dhoondhte hain.

### Input ke baare me sawaal

- Kitne riders? **`10^5` tak**, aur kam se kam 1.
- Numbers kitne bade hain? Antar `g` **1 se 60** seconds, sadak **1 se 100** km, ek pace **999999 tak** seconds per km. Finish time zyada se zyada lagbhag `10^8` hai, jo 32 bits me aa jaata hai, par surakshit rehne ke liye hum use 64-bit rakhte hain.
- Kya do riders ki pace ek ho sakti hai? **Haan.** Kya wo ek hi second par finish kar sakte hain? **Haan.**

### Race ke baare me sawaal

- Kya do riders ek doosre ko do baar paar kar sakte hain? **Nahi.** Ek jaisi raftaar seedhi lines banati hai, aur seedhi lines zyada se zyada ek baar kat-ti hain. To har jodi jawab me 0 ya 1 jodti hai.
- Kya koi rider apne baad shuru karne wale ko paar kar sakta hai? **Nahi.** Us rider ke shuru hone par wo aage hai, aur wahi seedhi-line tark kehta hai ki use sirf paar kiya ja sakta hai, wo paar nahi kar sakta. To har overtake theek ek jodi "pehle shuru karne wala, baad me shuru karne wala" ka hai.
- Jo rider teen ko paar kare kya wo teen baar gina jaata hai? **Haan.** Hum overtakes ginte hain, har jodi ka ek, overtake karne wale riders nahi.

### Output ke baare me sawaal

- Kya print karna hai? **Ek number**: overtakes.
- Kitna bada? Riders ki har jodi par zyada se zyada ek overtake, to zyada se zyada `n · (n − 1) / 2`, jo `10^5` riders ke liye `4999950000` hai. Iske liye **64 bits** chahiye.

> **Note:** Finish times `int` me aa jaate hain, ginti nahi aati. **Jodiyon ki ginti**, koi akela time nahi, `n^2` ki tarah badhti hai. Hamesha poochho ki tumhara counter kitna bada ho sakta hai.

Kya hum race ko seedha **simulate** kar sakte hain? Ghadi ko ek-ek second chalao, har rider ko aage badhao, aur har baar gino jab sadak par kram badle. Aakhri rider lagbhag `10^8` seconds ke baad finish kar sakta hai, aur har second `10^5` riders ko hilaana hai: bahut dheema. Ek samajhdar simulation ek paar karne ke pal se agle par kood sakti hai, par `10^5` riders me agla paar karne ka pal dhoondhna khud ek mushkil samasya hai. Is samasya ki chaal ye hai ki hume riders **kab** ya **kahan** paar karte hain nahi chahiye, sirf **kya** wo paar karte hain. Finish times iska jawab dete hain.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle tark. Do riders lo, `a` jo pehle shuru karta hai aur `b` jo baad me. Unki start se doori ko samay ke saamne banao:

```text
distance
  D |                    a .......*            a finishes at f_a
    |               b ......*                  b finishes at f_b < f_a
    |            .      .
    |         .      .
    |      .     .
  0 +---a------b-----------------------> time
       start  start
```

Har rider ki line **seedhi** hai, kyunki raftaar ek jaisi hai. Jab `b` shuru karta hai, `a` pehle se aage hai. Do seedhi lines **zyada se zyada ek baar** kat-ti hain. To:

- Agar `b` `a` se **pehle** finish kare (`f_b < f_a`), to `b` ne finish se pehle kahin `a` ki line kaati hogi: **ek overtake**.
- Agar `b` **usi second** finish kare (`f_b = f_a`), to lines theek finish par milti hain: wo saath pahunchte hain, **overtake nahi**.
- Agar `b` `a` ke **baad** finish kare, to `b` start par peeche tha aur end par bhi peeche, aur lines kabhi nahi kat-tin: **overtake nahi**.

Picture ko thode algebra se bhi jaanch sakte hain. Maan lo rider `a` second `s_a` par pace `p_a` ke saath shuru karta hai. Second `t ≥ s_a` par wo `(t − s_a) / p_a` km chala chuka hai. Rider `b` baad me shuru karta hai, `s_b > s_a`. **Samay** ka antar dekho: sadak par kisi bhi jagah `x` km par, `a` use second `s_a + x · p_a` par paar karta hai aur `b` second `s_b + x · p_b` par. Unka antar

```text
d(x) = (s_b + x * p_b) - (s_a + x * p_a) = (s_b - s_a) + x * (p_b - p_a)
```

`x` me ek seedhi line hai. Start par `d(0) = s_b − s_a > 0`: `b` start line ko `a` ke baad paar karta hai. Finish par `d(D) = f_b − f_a`. Positive se shuru hone wali seedhi line **ek baar** negative hoti hai, aur sirf tab jab uska ant negative ho. To `b` finish se pehle `a` se aage theek tab nikalta hai jab `f_b < f_a`. Agar `f_b = f_a`, to line 0 tak sirf `x = D` par pahunchti hai, khud finish line par. Ye picture ke peeche ka saboot hai, aur itna chhota hai ki interview me bola ja sake.

To poori samasya ban jaati hai: **wo jodiyan gino jahan baad me shuru karne wala sakht roop se pehle finish kare.** Start ke kram me likhi finish times `f_1, …, f_n` ki list me ye **galat kram** wali jodiyon ki ginti hai. Overtakes inversions hi hain, cycling jersey pehne hue.

Chalo kuch examples dekhte hain.

```text
D = 10, g = 60, paces 200 180 195 170   ->  f = 2000 1860 2070 1880   ->  3
```

**Kyun ye example?** Ye pehla sample hai. Rider 4 ki pace sabse achhi hai, par rider 2 ke khilaaf wo haarta hai: wo 120 seconds baad shuru karta hai aur sadak par sirf `10 · (180 − 170) = 100` seconds kamaata hai. To sirf tez pace ka matlab overtake nahi.

```text
D = 2, g = 30, paces 100 85 120 100 90   ->  f = 200 200 300 290 300   ->  1
```

**Kyun ye example?** Ye doosra sample hai, aur ties se bhara hai. Rider 2 antar ke theek 30 seconds kamaata hai aur rider 1 se finish line par milta hai. Riders 3 aur 5 bhi saath finish karte hain. Sirf rider 4 rider 3 ko paar karta hai. Agar finish times ki jagah paces gino, to 5 milta hai.

```text
D = 100, g = 60, paces 999999 999998 ... 900000   ->  every pair   ->  4999950000
```

**Kyun ye example?** Har rider pichhle se 1 second per km tez hai, to 100 km me wo 100 seconds kamaata hai, 60 second ke antar se zyada. Har baad wala rider har pehle wale ko paar karta hai. Jawab sabse bada mumkin hai, `2^31` ke paar.

Kuch observations:

- Overtake sirf **finish times** aur **start ke kram** par nirbhar hai. Beech me sadak par jagahein maayne nahi rakhtin.
- Start ka kram input ka kram hai, to hume riders ko start se kabhi sort nahi karna.
- Ek jodi theek tab gini jaati hai jab **`a` `b` se pehle ho aur `f_a > f_b`**. Barabar finish times kabhi nahi gine jaate.

### Brute force

Har finish time nikaalo, phir har jodi jaancho:

```python
count = 0
for a in range(n):
    for b in range(a + 1, n):
        if f[a] > f[b]:
            count += 1
```

Ye sahi hai, aur chhote tests ke liye hamara judge hai. Par `10^5` riders ke liye ye lagbhag `5 · 10^9` jodiyan jaanchta hai. C++ me bhi hamari machine par isme lagbhag 2.5 seconds lage, time limit ke dugne se zyada.

Dono ideas me kitna farak hai? Kuch sizes ka kaam yahan hai, double loop ke liye har jodi ka ek step aur merge sort ke liye lagbhag `n · log2(n)` steps ginte hue:

```text
riders n    pairs n(n-1)/2    n * log2(n)
10          45                about 33
1000        499500            about 10^4
10^5        4999950000        about 1.7 * 10^6
```

10 riders ke liye double loop aur bhi aasaan aur utna hi tez hai. `10^5` riders ke liye ye lagbhag teen hazaar guna zyada kaam hai. Limit `n ≤ 10^5` samasya ka hume batana hai ki use kaun sa idea chahiye.

### Optimal

Chalo galat kram wali jodiyan **merge sort** se ginte hain, chapter 5 ka tool. `sortCount(f, lo, hi)` riders `lo` se `hi − 1` par kaam karta hai. Ye unke beech ke overtakes lautata hai aur unke finish times **sorted** chhodta hai. Har aadhe par bharosa karo:

- **Base case:** ek rider, `hi − lo == 1`. Koi jodi nahi, to **0**. Ek number pehle se sorted hai.
- **Split:** `mid = (lo + hi) / 2`. `left = sortCount(f, lo, mid)`, `right = sortCount(f, mid, hi)`. Ab har aadha sorted hai, aur har aadhe ke **andar** ki jodiyan gini ja chuki hain.
- **Across:** baaki har jodi ka pehla rider baayen aadhe me aur baad wala daayen aadhe me hai. Unhe merge karte waqt gino.
- **Combine:** `left + right + across` lautao.

Merge karte waqt across jodiyan kaise ginein? Baayen aadhe me ek pointer `i` aur daayen me `j` rakho, dono sorted:

- Agar **`f[i] <= f[j]`**, to `f[i]` lo. Use `f[j]` nahi harata, na `f[j]` ke baad ka kuch, jo aur bada hai. Tie par baayan pehle jaata hai, to barabar times **nahi** gine jaate.
- Warna `f[j] < f[i]`. `f[j]` lo. Ye `f[i]` se chhota hai **aur** `f[i]` ke baad ke har baayen item se bhi, kyunki baayan aadha sorted hai. To `f[j]` baayen aadhe ke **`mid − i`** riders ko ek saath harata hai: `across += mid − i`.

```python
def sort_count(f, lo, hi):
    if hi - lo == 1:
        return 0
    mid = (lo + hi) // 2
    left = sort_count(f, lo, mid)
    right = sort_count(f, mid, hi)
    merged, i, j, cross = [], lo, mid, 0
    while i < mid and j < hi:
        if f[i] <= f[j]:
            merged.append(f[i])
            i += 1
        else:
            merged.append(f[j])
            cross += mid - i
            j += 1
    merged.extend(f[i:mid])
    merged.extend(f[j:hi])
    f[lo:hi] = merged
    return left + right + cross
```

Har across jodi theek ek baar kyun gini jaati hai? Ek baayan rider `a` aur ek daayan rider `b` lo jahan `f_a > f_b`. Merge ke dauraan `b` tab liya jaata hai jab `a` abhi baayen aadhe me intezaar kar raha hai, kyunki `a` bada hai aur merge chhota pehle leta hai. Us pal `a` intezaar kar rahe `mid − i` baayen riders me se ek hai, to jodi gini jaati hai, aur sirf tabhi, kyunki `b` ek baar liya jaata hai. Aur `f_a ≤ f_b` wali jodi kabhi nahi gini jaati: `a` `b` se pehle liya jaata hai, to jab `b` liya jaata hai `a` intezaar nahi kar raha.

Agar sorting riders ko start ke kram se hata deti hai, to hum aadhon ko sort kar hi kyun sakte hain? Kyunki across ginti ko sirf ye chahiye ki rider **kis aadhe** se aaya, uske andar ki jagah nahi. Har baayan rider har daayen rider se pehle shuru hua, abhi wo kisi bhi kram me hon. Andar ki jodiyan sorting ke kuch badalne se pehle gehri calls gin chuki thi.

Ab pehle sample ka recursion tree banate hain, `f = 2000 1860 2070 1880`:

```text
sortCount([2000 1860 2070 1880])
  sortCount([2000 1860])
    sortCount([2000])           base: 0
    sortCount([1860])           base: 0
    merge [2000] + [1860]       1860 < 2000: across 1   -> [1860 2000], returns 1
  sortCount([2070 1880])
    sortCount([2070])           base: 0
    sortCount([1880])           base: 0
    merge [2070] + [1880]       1880 < 2070: across 1   -> [1880 2070], returns 1
  merge [1860 2000] + [1880 2070]
    1860 <= 1880: take 1860
    2000 >  1880: take 1880, across += 1   (2000 is still waiting)
    2000 <= 2070: take 2000
    take 2070                    -> [1860 1880 2000 2070], across 1
returns 1 + 1 + 1 = 3
```

Teen overtakes teen alag jagah milte hain: baayen aadhe me rider 2 rider 1 par, daayen aadhe me rider 4 rider 3 par, aur aadhon ke paar rider 4 rider 1 par. Ye rahe pehli ginti tak ke stack frames, neeche wale frame se upar wale tak:

```text
step 1  [sc(0,4)]                          split at 2
step 2  [sc(0,4), sc(0,2)]                 split at 1
step 3  [sc(0,4), sc(0,2), sc(0,1)]        base case: 0
step 4  [sc(0,4), sc(0,2), sc(1,2)]        base case: 0
step 5  [sc(0,4), sc(0,2)]                 merge: across 1, returns 1
step 6  [sc(0,4), sc(2,4)]                 split at 3, and so on
```

Stack kabhi lagbhag `log2(n) + 1` frames se gehra nahi hota: `10^5` riders ke liye 18. Yahan recursion depth ki koi chinta nahi.

Chalo doosre sample ka bhi hand run karte hain, uske ties ki wajah se. `f = 200 200 300 290 300`, `[200 200]` aur `[300 290 300]` me banta:

```text
merge [200] + [200]             200 <= 200: take left, across 0
inside [300 290 300]:
  merge [290] + [300]           290 <= 300: take left, across 0  -> [290 300]
  merge [300] + [290 300]       290 < 300: take 290, across += 1
                                300 <= 300: take left 300, across stays 1
merge [200 200] + [290 300 300] every left item is smaller: across 0
total 0 + 1 + 0 = 1
```

Dono ties, 200 aur 300 par, "baayan lo" jaate hain aur kuch nahi jodte. Sirf rider 4 (290) ka rider 3 (300) ko paar karna gina jaata hai. Jawab 1 hai.

Ek aur hand run, 8 finish times par, dikhata hai ki ginti tree ke levels par kaise failti hai. `f = 5 1 7 3 8 2 6 4` lo. Hum level by level likhte hain ki har merge apne do aadhon ke paar kya ginta hai:

```text
level 3 (pairs):   [5|1] 1   [7|3] 1   [8|2] 1   [6|4] 1        sum 4
level 2 (fours):   [1 5|3 7] 1   [2 8|4 6] 2                   sum 3
level 1 (eight):   [1 3 5 7|2 4 6 8]  3 + 2 + 1 = 6             sum 6
total 4 + 3 + 6 = 13
```

Aakhri merge me `2` intezaar kar rahe teen baayen items `3 5 7` ko harata hai, `4` `5 7` ko, aur `6` `7` ko: `3 + 2 + 1 = 6`. List ki jodiyan haath se gino aur tumhe bhi 13 milega. Har jodi theek ek level par gini jaati hai: wo level jahan uske do riders pehli baar alag aadhon me bant-te hain.

> **Note:** time = calls × har call ka kaam. Lagbhag `2n` calls hain, aur tree ke har level ke merges har rider ko ek baar chhoote hain, to har level `O(n)` ka hai. `log2(n)` levels ke saath kul `O(n log n)` hai: `10^5` riders ke liye lagbhag `1.7 · 10^6` steps, saari jodiyon ke `5 · 10^9` ke mukable.

Ab galat mod. Chaar hain, aur har ek aisi galti hai jo learners sach me karte hain.

**Galat mod 1: har jodi jaanchna.** Double loop sabse natural code hai, aur sahi hai. Par `n = 10^5` ise lagbhag `5 · 10^9` checks bana deta hai, aur time khatam ho jaata hai. **Seekh: jodiyon ke sawaal ke saath `n` `10^5` tak matlab "har ek ko dekhe bina jodiyan gino". Merge sort counting theek yahi karta hai.**

**Galat mod 2: paces ginna.** Ye kehna lubhaata hai ki "baad me shuru karne wala tez rider overtake karta hai", aur `p_a > p_b` wali jodiyan ginna. Par tez pace ko `D` km me `(b − a) · g` seconds ka antar poora karna hai. Pehle sample me rider 4 rider 2 se tez hai aur phir bhi use nahi pakadta. Pace ginti pehle sample ke liye 5 aur doosre ke liye 5 deti hai, 3 aur 1 ki jagah. **Seekh: kahani ko har item ke ek exact number me badlo, yahan finish second, aur saabit karo ki un numbers ko milana sawaal ke barabar hai.**

**Galat mod 3: ties ginna.** Merge me koi baayan item lene ke liye `f[i] < f[j]` likhta hai. Tab barabar times par daayan item pehle jaata hai aur jodi gin li jaati hai. Doosra sample dikhata hai: ye 1 ki jagah 3 print karta hai. **Seekh: soch-samajh kar tay karo ki tie kis taraf jaata hai. "Ek hi second overtake nahi" matlab barabar items ko baayen se pehle jaana hai, `<=`.**

**Galat mod 4: ginti 32 bits me.** Har finish time `int` me aata hai, aur `mid − i` bhi. Par saare `across` values ka jod `4999950000` tak pahunch sakta hai. Java me `int` bina kisi error ke ghoom kar galat number ban jaata hai. **Seekh: jodiyon ka counter `n^2` ki tarah badhta hai. Lagbhag `10^5` ke `n` ke liye `long long` / `long` lo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya finish time **`k · g + D · p`** hai jahan `k` **0 se** gina? Haan: rider 1 second 0 par shuru karta hai.
- Kya merge **`<=`** par baayan item leta hai? Haan, ties overtakes nahi hain.
- Kya daayan item lene par **`mid − i`** juda? Haan, intezaar kar rahe saare baayen riders.
- Kya ginti aur return type **64-bit** hain? Haan, `long long` / `long`.
- Kya merge ke liye **ek shared buffer** use hota hai, har call me nayi list nahi? Haan, C++, Java, C aur JavaScript me.
- Kya depth surakshit hai? Lagbhag 18 frames.

Merge ke baare me ek vyavahaarik baat. Python version har merge me ek chhoti nayi list banata hai, jo aasaan aur kaafi tez hai. C++, Java, C aur JavaScript me hum pehli call se pehle **`n` numbers ka ek buffer** banate hain aur har merge ko uske hisse `lo..hi` me likhne dete hain, phir wapas copy. `2 · 10^5` calls me se har ek me naya vector banana bhi chalta hai, par wo zyaadatar time memory maangne me lagata hai. Shared buffer surakshit hai kyunki merge sirf apni range me likhta hai, aur us range ki gehri calls uske chalne tak khatam ho chuki hoti hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain. Chaar base cases dekho, phir teen merges, aur ginti kaise 3 tak judti hai.

[[visual:cycle-overtakes-dry-run]]

### Time complexity kya hai?

Merge sort lagbhag `2n` calls karta hai. Recursion tree ke `log2(n)` levels me se har ek par merges milkar har rider ko ek baar chhoote hain. To Time complexity `O(n log n)` hai. `10^5` riders ke liye ye kuch million steps hain, har language me tez. Brute force `O(n^2)` hai.

### Space complexity kya hai?

Merge ko `n` numbers ka buffer chahiye, aur stack `O(log n)` frames rakhta hai. Kul `O(n)`. Hum `n` finish times bhi rakhte hain, jo input ko waise bhi chahiye.

### Dilchasp observations

- Jawab finish times ke **inversions** ki ginti hai. Ye finish times ko sort karne ke liye zaroori **bagal walon** ki swaps ki ginti bhi hai, jaise bubble sort karta hai: do bagal walon ki har swap theek ek galat kram wali jodi theek karti hai.
- Race par iska ek pyaara matlab hai: agar tum sadak par riders ka kram badalte dekho, to har badlaav ek rider ka ek doosre ko paar karna hai, aur badlaavon ki kul ginti hamara jawab hai.
- Agar har rider ki **pace ek** ho, to finish times har baar `g` se badhte hain, aur koi kisi ko paar nahi karta: jawab 0 hai, sadak kitni bhi lambi ho. `m` jagah pehle shuru karne wale rider ko paar karne ke liye rider ki pace `m · g / D` seconds per km se zyada behtar honi chahiye.
- Sirf finish ka kram jawab nahi deta. Tumhe **start** ka kram bhi chahiye. Yahan wo input ka kram hai, isiliye hum `f` input ke kram me nikaalte hain aur sirf recursion ke andar sort karte hain.
- Agar antar `g` 0 hota, to sab saath shuru karte, aur ek hi pal shuru karne wale riders "overtake" nahi kar sakte. Formula list me dheeme se aage wale tez rider ko overtake gin leta, jo galat hota. Isiliye `g ≥ 1`.
- Merge sort bottom-up bhi likha ja sakta hai, bina recursion: lambai 1 ke runs merge karo, phir 2, phir 4, aur aage, har baar across ginti jodte hue. Ye wahi jawab deta hai. Recursive version leap of faith se saabit karna aasaan hai, aur uski 18 frames ki depth koi khatra nahi.
- Finish times par Fenwick tree bhi `O(n log n)` me wahi ginti deta hai. Merge sort ko koi extra structure nahi chahiye, aur ye is module ka tool hai.

### Khud kaise test karein

Random chhoti races par double loop ko judge banao: 30 riders tak, chhoti paces, taaki overtakes aur ties dono aksar hon. Kuch tests aise banao jahan bahut se riders ek hi second par finish karein, kyunki tie bug wahin chhupta hai. Phir ek race chalao jahan har jodi overtake ho, `10^5` riders ke saath, aur jaancho ki tum `4999950000` print karte ho. Agar tumhara Java solution wahan negative ya bahut chhota number print kare, to tumhara counter `int` hai.

Ek chhota stress test ise aadat bana deta hai. Ek generator likho jo random race print kare, us par double loop aur apna merge sort chalao, aur milao. Alag seeds ke saath hazaar baar dohrao. Jab wo alag hon, race print karo: wo chhoti hai, to tum finish times bana kar haath se wo jodi dhoondh sakte ho jo unme se kisi ne galat ki.

### Aam galtiyan

- Saari jodiyon par double loop.
- Finish time ki jagah pace se ginna.
- Merge me `<=` ki jagah `<`, to ties gine jaate hain.
- `int` counter.
- Pehle rider ko 0 ki jagah second `g` par shuru karna. Ye har time ko ek hi raashi se khisakaata hai, to jawab nahi badalta, par ye 1-indexing ki chook ka ishaara hai jo kahin aur nuksaan kar sakti hai.

### Hamare tests kaun se edge cases jaanchte hain

Ek rider (jawab 0); dono kram me aur tie wale do riders; theek saath finish karne wale riders, ek jodi aur bahut si; tez rider jo phir bhi antar nahi pat paata; `10^5` riders ke saath har jodi overtake, jawab `4999950000`; koi overtake nahi (finish times badhte hue), jawab 0; aur har tarah ki paces ke saath `10^5` riders ki random races.

### Interview follow-ups

- "Har rider ne kitne riders ko paar kiya?" Har daayen item ke liye uska joda `mid − i` gino, aur sort karte waqt use rider ke number ke saath rakho.
- "Sirf wo overtakes gino jahan paar karne wala `t` seconds se zyada kamaaye." Ye `f_a − f_b > t` wali jodiyan hain: har merge me, merge se pehle ek doosre pointer ko chala kar unhe gino, jaise gap wali jodiyon par chapter 5 ki samasya me.
- "Pehla overtake kaun sa hua?" Ab pal maayne rakhta hai, sirf hona nahi. Overtake karne wali har jodi us jagah paar karti hai jahan `d(x) = 0`, to uska time fraction ke roop me exact nikaala ja sakta hai. Par arabon jodiyan ho sakti hain, to sabki list banana mumkin nahi; pehle ke liye socho ki kaun se riders shaamil ho sakte hain, jaise sadak par maujooda kram me padosi.
- "Sabse chhota antar `g` kya hai jiske liye koi overtake na kare?" Koi overtake nahi karta jab finish times list me kabhi nahi girte: `k · g + D · p_k` ghatna nahi chahiye. Isse har padosi ki ek shart milti hai, `g ≥ D · (p_k − p_(k+1))`, to jawab un values me sabse bada hai, ya 1 agar sab chhote hon. Koi sorting chahiye hi nahi.
- "Riders ek hi second par bhi shuru kar sakte hain." Tab saath shuru karne wali jodiyan kabhi overtakes nahi: ginne se pehle start time se sort karo, aur barabar starts ke andar finish time se.

**Seekh: jab kahani poochhe ki koi cheez kitni baar kisi aur se aage nikalti hai, to har item ka ek number dhoondho jiska kram poori kahani batata hai, use saabit karo, aur phir galat kram wali jodiyan merge sort se gino. Ties soch-samajh kar tay karo, aur counter ko `n^2` ke hisaab se rakho.**
