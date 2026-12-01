## Samasya

**Ek shelf par `n` martaban ek line me hain, aur har martaban me kism 1, 2 ya 3 hai. 1 swap koi bhi 2 martaban aapas me badalta hai. Wo sabse kam swaps print karo jo pehle saare 1, phir saare 2, phir saare 3 laa dein.**

```
Input:
8
1 2 2 3 1 3 1 1

Output:
4
```

Kism 1 ke 4 martaban hain, kism 2 ke 2 aur kism 3 ke 2, to sorted shelf me positions 1 se 4 par 1, positions 5 se 6 par 2 aur positions 7 se 8 par 3 hote hain. Positions 2 aur 5 swap karo, phir positions 4 aur 7: inme se har swap 2 martaban ghar bhejta hai. Phir positions 3, 6 aur 8 ke martaban 3 ke loop me ghoomte hain, jiske 2 aur swaps lagte hain. Kul 4 swaps.

## Samasya samjho

Ye problem lesson ke three-colour sort jaisi dikhti hai, aur theek yahi jaal hai. Lesson ka one-pass partition 3 kismon ki shelf ko **sort** karta hai. Yahan hume use **sabse kam swaps** me sort karna hai, aur partition ko parwaah nahi ki wo kitne swaps karta hai. To kisi bhi loop ke baare me sochne se pehle samajhte hain ki ek swap kya kar sakta hai.

Pehle, har martaban ko kahan pahunchna hai? Har kism ke martabanon ki ginti nahi badalti. Maan lo `cnt1`, `cnt2`, `cnt3` wo numbers hain. Tab sorted shelf me:

- positions `1 .. cnt1` par kism 1. Ise **1 ka zone** kaho.
- positions `cnt1 + 1 .. cnt1 + cnt2` par kism 2, **2 ka zone**.
- aakhri `cnt3` positions par kism 3, **3 ka zone**.

To target jaanne ke liye kuch sort karne ki zaroorat nahi. Ginna kaafi hai.

Doosra, permutation sort karne se ek bada fark. Same kism ke martaban **ek jaise** hain. Laddoo ke martaban ko parwaah nahi ki use laddoo ki kaunsi jagah mili, bas wo 1 ke zone ke andar ho. To martaban tabhi "ghar" hai jab wo apni kism ke zone me kahin bhi khada ho. Aur jo martaban pehle se ghar hai use **kabhi hilna nahi padta**.

Teesra, khud swap. Swap koi bhi 2 martaban leta hai, paas ke ya door ke. 1 swap kitne martaban ghar bhej sakta hai? Zyada se zyada 2, wo 2 jinhe wo hilata hai. Wo 2 ko ghar tabhi bhejta hai jab har martaban doosre ke zone me jaaye: jaise 1 ke zone me khada kism 2 ka martaban aur 2 ke zone me khada kism 1 ka martaban. Aise pair ko hum **trade** kahenge.

Ye raha Sample 1, har martaban par uski kism aur zone ka label:

| position | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| kism | 1 | 2 | 2 | 3 | 1 | 3 | 1 | 1 |
| zone | 1 | 1 | 1 | 1 | 2 | 2 | 3 | 3 |
| ghar? | haan | nahi | nahi | nahi | nahi | nahi | nahi | nahi |

7 martaban galat jagah par hain. Sirf position 1 ghar hai.

> **Note:** Interview me jaldi poochho "kya barabar elements ek jaise maane jaate hain?". Yahan maane jaate hain, aur isse sab badal jaata hai: har martaban ki koi ek sahi jagah nahi, sirf ek sahi zone hai. Alag values (permutation) ke saath jawab `n - cycles` hai; sirf 3 values ke saath hum iski jagah ek table me chhote loops ginenge.

Hal ka dhaancha, hal jaanne se pehle:

```
read n and a[1..n] -> count the kinds -> describe every jar by (kind, zone) -> 1 number from a few counts
```

### Input ke sawaal

- Kitne martaban? **1 se 4 · 10^5 tak.**
- Kaunsi values aati hain? **Sirf 1, 2 aur 3.** Inme se koi bhi gayab ho sakti hai; tab uska zone khaali hai.
- Kya saare martaban 1 hi kism ke ho sakte hain? **Haan,** aur tab jawab 0 hai.

### Output ke sawaal

- Kya print hota hai? **1 integer**, sabse kam swaps.
- Ye kitna bada ho sakta hai? Kaam ka swap kam se kam 1 martaban ghar bhejta hai, to jawab zyada se zyada galat jagah wale martabanon ki ginti hai, `n` se kam. Asal me sabse bura case `2n / 3` hai, hamari sabse badi shelves ke liye lagbhag 266666. Ye `int` me aata hai.
- Kya 0 ho sakta hai? **Haan,** jab shelf pehle se sorted hai.

Ab hum task jaante hain. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Kuch shelves ke jawab haath se nikaalte hain.

**Example 1:** Sample 1, `1 2 2 3 1 3 1 1` → `4`.

**Kyun ye example?** Isme dono tarah ke sudhaar hain. 2 trades (1 swap 2 martaban ghar bhejta hai) aur 3 martabanon ka 1 loop jise koi trade theek nahi kar sakta. Jo formula 2 me se sirf 1 tarah jaanta hai wo yahan fail hota hai.

**Example 2:** `2 2 3 3 1 1` → `4`.

**Kyun ye example?** Har martaban galat jagah par hai, par 1 bhi trade nahi hai: 1 ke zone me sirf 2 hain, jabki 2 ke zone me koi 1 nahi. Ye sirf 3-tarfa loops se bana hai. Idea "har swap 2 martaban theek karta hai, to jawab misplaced / 2 hai" yahan 3 kehta hai, aur sach 4 hai.

**Example 3:** `1 1 3 3 3` → `0`.

**Kyun ye example?** Kism 2 gayab hai, to 2 ka zone khaali hai aur 3 ka zone 1 ke theek baad shuru hota hai. Shelf pehle se sorted hai. Jo tareeka maanta hai ki saari 3 kismein maujood hain, wo khaali zone par toot sakta hai.

**Example 4:** `3 3 2 2 1 1` → `2`.

**Kyun ye example?** Ulti shelf bahut bigdi dikhti hai, par isme sirf trades hain: 1 ke zone wale 3, 3 ke zone wale 1 se jagah badalte hain. 2 pehle se beech me ghar par hain. Isko 2 swaps chahiye, jabki 4 martaban galat jagah par hain.

Position 1 se shuru karte hain aur Example 1 haath se hal karte hain. Har galat martaban ko hum **"zone me kism"** likhte hain:

- Position 2: zone 1 me ek 2. Position 3: zone 1 me ek 2.
- Position 4: zone 1 me ek 3.
- Position 5: zone 2 me ek 1. Position 6: zone 2 me ek 3.
- Positions 7 aur 8: zone 3 me ek 1, do baar.

Ab trades dhoondho. "Zone 1 me ek 2" aur "zone 2 me ek 1" trade karte hain: positions 2 aur 5 swap karo. "Zone 1 me ek 3" aur "zone 3 me ek 1" trade karte hain: positions 4 aur 7 swap karo. In 2 swaps ke baad shelf `1 1 2 1 2 3 3 1` hai, aur 3 martaban abhi bhi galat hain: zone 1 me ek 2 (position 3), zone 2 me ek 3 (position 6), zone 3 me ek 1 (position 8).

In 3 me koi trade nahi bacha: zone 1 wale 2 ko zone 2 me ek 1 chahiye, aur wahan koi nahi. Ye ek **loop** banate hain: 2 zone 2 chahta hai, jahan 3 khada hai; 3 zone 3 chahta hai, jahan 1 khada hai; 1 zone 1 chahta hai, jahan 2 khada hai. Positions 3 aur 8 swap karo: 1 ghar zone 1 me pahunchta hai, aur 2 zone 3 me aa jaata hai. Ab "zone 3 me ek 2" aur "zone 2 me ek 3" ek trade banate hain: positions 6 aur 8 swap karo. Dono ghar. Us loop ke 3 martabanon ke liye 2 swaps lage.

Kul: 2 trades + loop ke 2 swaps = 4. Sorted shelf `1 1 1 1 2 2 3 3` hai.

Observations:

- **Sirf (kism, zone) maayne rakhta hai.** Same zone me same kism ke 2 martaban bilkul ek jaisa vyavhaar karte hain. To poori shelf ek 3 × 3 table me simat sakti hai: `c[x][y]` = zone `y` me khade kism `x` ke martabanon ki ginti. Diagonal `c[x][x]` me pehle se ghar wale martaban hain.
- **Trade 1 swap se 2 martaban theek karta hai.** Iske liye zone `y` me kism `x` ka martaban aur zone `x` me kism `y` ka martaban chahiye. Kism `x` aur `y` ke beech trades zyada se zyada `min(c[x][y], c[y][x])` hain.
- **Koi swap 2 se zyada martaban theek nahi karta.** Wo sirf 2 martaban hilata hai.
- **Jo koi trade theek nahi kar sakta wo 3 ka loop hai.** 3 martabanon ke loop ko 2 swaps chahiye: pehla 1 martaban ghar bhejta hai aur baaki 2 ko trade bana deta hai, doosra wahi trade hai.

**Pehle ek galat mod.** "Har swap 2 martaban theek karta hai, to jawab galat jagah wale martabanon ki ginti ko 2 se bhaag dena hai." Example 2 par 6 martaban galat hain, jo 3 deta hai. **Par ye galat jawab deta hai!** Jawab 4 hai. Swap 2 martaban tabhi theek karta hai jab wo trade ho. Example 2 me ek bhi trade nahi; uske 3 ke 2 loops me se har ek ko 2 swaps chahiye, aur 2 swaps me 3 martaban, 1 swap me 2 martaban se kam hai. **Seekh: check karo ki kisi kadam ka sabse achha case sach me mumkin hai ya nahi. Yahan "1 swap me 2 martaban" wale kadam ko ek partner chahiye jo shaayad maujood hi na ho.**

**Doosra galat mod.** "Har galat martaban ko 1 swap chahiye." Example 1 par ye 7 deta hai. **Par ye galat jawab deta hai!** Jawab 4 hai. Ye bhool jaata hai ki trade 1 swap se 2 martaban ghar bhejta hai. Ye pehli galti ka ulta hai: jahan pehla zyada ummeed wala tha, ye zyada niraash hai.

**Teesra galat mod, lalchaane wala.** "Lesson ne Dutch flag partition se 3 rang 1 pass me sort kiye. Uske swaps gin lo." Example 1 par chalaate hain, sirf 2 alag martabanon ke swaps gin kar. Ye positions 4 aur 8 swap karta hai (ek 3 peechhe), phir 2 aur 4, 3 aur 5, 6 aur 7, aur aakhir me 4 aur 6: 5 swaps. **Par ye galat jawab deta hai!** Jawab 4 hai. Positions 2 aur 4 ka swap dekho: ye ek 2 ko position 4 par le jaata hai, jo abhi bhi 1 ke zone me hai, to us 2 ko baad me phir hilna padta hai. Partition ko sirf itni parwaah hai ki shelf ant me sorted ho; wo kabhi nahi poochhta ki swap dono martaban ghar bhejta hai ya nahi. **Seekh: jo algorithm sort karta hai wo zaroori nahi sabse kam moves me sort kare. "Sabse kam" ke liye apna alag tark chahiye.**

### Brute force

Seedha tareeka swaps sach me karta hai, par unhe achhe se chunta hai. Pehle, har galat martaban ke liye baaki shelf me ek trade partner dhoondo aur swap karo. Jab koi trade na bache, to baaki galat martaban 3 ke loops me hain: har ek ke liye, aage ka koi bhi martaban le aao jiski kism uski jagah ko chahiye.

```
want = the sorted shelf          // want[i]: the kind position i must hold
for i = 1 .. n:                   // pass 1: trades
    if a[i] != want[i]:
        find j > i with a[j] == want[i] and want[j] == a[i]
        if found: swap a[i], a[j]; swaps += 1
for i = 1 .. n:                   // pass 2: loops of 3
    if a[i] != want[i]:
        find j > i with a[j] == want[i] and a[j] != want[j]
        swap a[i], a[j]; swaps += 1
print swaps
```

Kya ye sahi hai? Pass 1 har mumkin trade karta hai: agar position `i` ka trade partner `i` ke baad kahin tha, to scan use dhoondh leta hai, aur `i` se pehle wala partner `i` ko tabhi le chuka hota jab uska scan hua. Pass 2 me har swap 1 martaban ghar bhejta hai aur uske loop ke baaki hisse ko trade bana deta hai, jise agli galat position utha leti hai. Humne ise 8 martaban tak ki har shelf par breadth-first search se bhi milaaya: gintiyan hamesha milti hain.

Ye kitna dheema hai? Har galat martaban shelf ke ant tak scan kar sakta hai. Shelf "pehle saare 2, phir saare 3, phir saare 1" par ek bhi trade nahi, to pass 1 me har scan ant tak chalta hai: lagbhag `n^2 / 2` steps. `n = 4 · 10^5` ke saath ye lagbhag `8 · 10^10` steps hai. C++ version 1 second ki limit ke saamne 12 seconds se zyada chalta hai. Chhoti shelves ke checker ke roop me theek hai, aur isko sorted copy `want` chahiye, O(n) extra memory.

Barbaadi kahan hai? Scans akele martaban dekhte hain, par humne dikhaya ki sirf (kism, zone) ka pair maayne rakhta hai. Aise sirf 9 pairs hain. Hume unhe ginna chahiye, unme dhoondhna nahi.

### Optimal

1 pass me table `c[x][y]` bharo, phir 9 numbers se jawab nikaalo.

**Step 1: zones.** Kismein gino: `cnt1`, `cnt2`. Position `i` (0-based) zone 1 me hai agar `i < cnt1`, zone 2 me agar `i < cnt1 + cnt2`, aur warna zone 3 me.

**Step 2: table.** Har position `i` ke liye `c[kind][zone]` me 1 jodo.

**Step 3: trades.** Kismon ke har pair `(x, y)` ke liye trades `t = min(c[x][y], c[y][x])` hain. Har ek 1 swap ka hai. Unke baad is pair ke `c[x][y] + c[y][x] - 2t` martaban abhi bhi galat hain.

**Step 4: loops.** Step 3 se bache martaban jodo. Ise `left` kaho. Ye 3 ke loops banate hain, har ek 2 swaps ka, to `2 · left / 3` jodo.

```
answer = min(c[1][2], c[2][1]) + min(c[1][3], c[3][1]) + min(c[2][3], c[3][2]) + 2 * left / 3
```

Ye rahi Example 1 ki table (rows kismein hain, columns zones):

| kism \ zone | 1 | 2 | 3 |
|---|---|---|---|
| 1 | 1 | 1 | 2 |
| 2 | 2 | 0 | 0 |
| 3 | 1 | 1 | 0 |

- Kism 1 aur 2: `min(c[1][2], c[2][1]) = min(1, 2) = 1` trade. Bacha: `1 + 2 - 2 = 1` martaban.
- Kism 1 aur 3: `min(c[1][3], c[3][1]) = min(2, 1) = 1` trade. Bacha: `2 + 1 - 2 = 1` martaban.
- Kism 2 aur 3: `min(c[2][3], c[3][2]) = min(0, 1) = 0` trades. Bacha: `0 + 1 = 1` martaban.
- `left = 3`, to 1 loop: 2 swaps.

Jawab `1 + 1 + 0 + 2 = 4` hai. Ye haath wale hal se milta hai.

Example 2, `2 2 3 3 1 1`, ke liye: zones positions 1-2, 3-4 aur 5-6 hain. Table me `c[2][1] = 2`, `c[3][2] = 2`, `c[1][3] = 2` hain, aur baaki sab jagah 0. Har `min` 0 hai, `left = 6`, aur jawab `2 · 6 / 3 = 4` hai.

**Ye minimum kyun hai?** 3 chhoti baatein.

1. **Ghar wale martabanon ko kabhi hilna nahi padta.** Unhe hilaana sirf kaam badhata hai.
2. **Har galat martaban ek teer hai** us zone se jisme wo khada hai, apni kism ke zone tak. Size `s` ke zone me theek `s` martaban hain, aur uski kism ke theek `s` martaban maujood hain, to har zone se nikalne wale teer uske andar aane wale teeron ke barabar hain. Aise teer hamesha band loops me bant jaate hain, aur 3 zones ke saath har loop me 2 ya 3 teer hote hain (lamba loop kisi zone se do baar guzarta aur chhote loops me kat sakta).
3. **`L` martabanon ke loop ko `L - 1` swaps chahiye,** bilkul permutation ki cycle ki tarah: koi swap 2 se zyada martaban ghar nahi bhejta, aur sirf loop ka aakhri swap 2 bhej sakta hai. To kul `misplaced - (number of loops)` hai, aur hume **jitne ho sake utne loops** chahiye. 2-loop 2 martaban leta hai aur 3-loop 3, to hume jitne ho sake utne 2-loops chahiye. Wo kismon ke har pair ke liye `min(c[x][y], c[y][x])` hai, aur un sabko lena hamesha allowed hai.

Aur jo bacha wo sach me 3-loops banata hai? Trades ke baad kinhi 2 kismon ke beech sirf 1 disha bachti hai. Kyunki har zone ke andar aur bahar ke teer barabar hain, bache hue martaban "zone 2 me 1, zone 3 me 2, zone 1 me 3" ya iske ulte roop me, barabar gintiyon me jude hone chahiye. To `left` 3 ka multiple hai, aur `left / 3` loops har ek 2 swaps ke hain. Saari chhoti shelves par breadth-first search har shelf par is formula se sehmat hai.

> **Note:** Extra memory 9 counters (aur 2 zone borders) hai, O(1), aur input badla bhi nahi jaata. Yahi is chapter ka in-place point hai: jab dikh jaaye ki sirf (kism, zone) maayne rakhta hai, to poori shelf ek fixed-size table me simat jaati hai. Jo hal sorted copy `want` banata hai aur use `a` se milaata hai wo O(n) extra memory leta hai; wo bhi yahan saare tests paas karta hai, bas ginti table se kare, scans se nahi.

**C++.**

```cpp
int c[3][3] = {};
for (int i = 0; i < n; i++) {
    int zone = i < end1 ? 0 : (i < end2 ? 1 : 2);
    c[a[i] - 1][zone]++;
}
int swaps = 0, left = 0;
for (int x = 0; x < 3; x++)
    for (int y = x + 1; y < 3; y++) {
        int two = min(c[x][y], c[y][x]);
        swaps += two;
        left += c[x][y] + c[y][x] - 2 * two;
    }
swaps += 2 * (left / 3);
```

Table 0-based hai: kism `k` row `k - 1` hai aur zone `z` column `z - 1`. `end1` 1s ki ginti hai aur `end2` 1s aur 2s ki milaa kar ginti, jo pehle ginti wale loop me milti hain. `int c[3][3] = {}` saare 9 cells 0 se shuru karta hai.

**Java.**

```java
int[][] c = new int[3][3];
for (int i = 0; i < n; i++) {
    int zone = i < end1 ? 0 : (i < end2 ? 1 : 2);
    c[a[i] - 1][zone]++;
}
int swaps = 0, left = 0;
for (int x = 0; x < 3; x++)
    for (int y = x + 1; y < 3; y++) {
        int two = Math.min(c[x][y], c[y][x]);
        swaps += two;
        left += c[x][y] + c[y][x] - 2 * two;
    }
swaps += 2 * (left / 3);
```

`new int[3][3]` 0 se bhara shuru hota hai. Saari values 4 · 10^5 se neeche rehti hain, to har jagah `int` kaafi hai.

**Complexity boxes.** Brute force O(n^2) hai. Library sort se copy sort karna O(n log n) leta hai aur phir bhi swaps nahi ginta. Table ginna O(n) hai, 9 counters ke saath. Hum O(n) se behtar nahi kar sakte, kyunki har martaban padhna padega.

## Code likho

Code se pehle sanity checks:

- Kya zones gintiyon se, table bharne se pehle, nikaale gaye?
- Kya khaali zone (gayab kism) chalta hai? `cnt2 = 0` ke saath `end1 == end2`, aur koi position zone 2 me nahi aati. Ye theek hai.
- Kya trades `min` se gine gaye, kismon ke har pair `(x, y)` ke liye ek baar, `x < y` ke saath?
- Kya 3 se bhaag dene se pehle `left` saare 3 pairs par joda gaya?
- Kya loop ki cost `2 * (left / 3)` hai, `left / 2` ya `left` nahi?
- Kya input fast padha jaata hai? Dheeme readers ke liye 4 · 10^5 numbers bahut hain.

2 achhe haath ke tests: `2 3 1` ko 2 dena chahiye (3 ka shuddh loop), aur `2 1` ko 1 (shuddh trade).

[[code-tabs]]

Saare 5 versions pehle kismein ginte hain, phir doosre pass me table bharte hain, phir 3 `min` karte hain. C version padhna aur ginna ek hi loop me karta hai. JavaScript version table ke liye arrays ka chhota array use karta hai. Koi bhi `a` nahi badalta; gintiyan hi akeli extra memory hain.

## Jaancho aur seekho

Chalo Sample 1 par table bharti hui dekhte hain, phir kismon ke 3 pairs, phir loops.

[[visual:sweet-jars-dry-run]]

8 martaban table ko ek-ek cell karke bharte hain. Phir kism 1 aur 2 se 1 trade, kism 1 aur 3 se 1 trade, aur kism 2 aur 3 se koi nahi. 3 martaban bachte hain: 1 loop, 2 swaps. Jawab 4 hai.

**Time complexity:** O(n): kismein ginne ke liye 1 pass, table bharne ke liye 1 pass, phir 9 cells ke liye constant kaam. `n = 4 · 10^5` ke liye ye `10^6` se kam simple steps hain, scan karne wale brute force ke lagbhag `8 · 10^10` ke saamne.

**Space complexity:** O(1) extra: 9 counters aur 2 zone borders, martabanon ke array ke alawa.

Dilchasp observations:

- **Barabar elements problem badal dete hain.** Permutation me har element ka 1 ghar hai aur jawab `n - cycles` hai. Sirf 3 values ke saath har martaban kahan jaaye isme azaadi hai, aur sabse achha chunaav hai jitne ho sake utne 2-loops banana.
- **3 × 3 table me sab kuch hai.** Zone ke andar martabanon ka kram kabhi maayne nahi rakhta; sirf ye ki har zone me har kism ke kitne khade hain.
- **2-loops 2 martaban par 1 swap lete hain, 3-loops 3 martaban par 2 swaps.** To `M` galat martabanon ke saath jawab `M / 2` aur `2M / 3` ke beech hai.
- **Bache hue hamesha santulit loops me aate hain.** Trades ke baad gintiyan `c[1][2]`, `c[2][3]`, `c[3][1]` (ya ulti disha) barabar hoti hain. Isiliye `left` hamesha 3 ka multiple hai.
- **Sort karna aur sabse kam moves me sort karna alag kaam hain.** One-pass partition pehle ke liye sabse achha auzaar hai aur doosre ke liye galat jawab.

Humne kaise test kiya:

- Brute force, pehle trades aur phir loops, ne har chhota test check kiya, aur 8 martaban tak ki saari shelves par breadth-first search ne use aur formula dono ko pakka kiya.
- Sirf 3-tarfa loops wali shelves (2s, phir 3s, phir 1s, aur ulta) galat ginti ko aadha karna pakadti hain.
- Ulti shelves aur sirf 2 kismon wali shelves me sab trades hain; ye har galat martaban par 1 swap lagaana pakadti hain.
- Random shelves Dutch flag partition ke swaps ginna pakadti hain, jo lagbhag hamesha minimum se zyada hota hai.
- Sirf 3-tarfa loops se bani 4 · 10^5 martabanon ki shelves brute force ke har scan ko ant tak chalaati hain, jo O(n^2) idea pakadta hai.
- Gayab kism wali, sirf 1 kism wali aur 1 martaban wali shelves khaali zones check karti hain.

Aam galtiyan:

- misplaced / 2 print karna, jo 3 ke loops bhool jaata hai.
- Galat jagah wale martabanon ki ginti print karna, jo trades bhool jaata hai.
- Three-colour partition ke swaps ginna.
- Trades ko `min(c[x][y], c[y][x])` ki jagah akele `c[x][y]` se ginna.
- Bache martabanon ke liye `2 · left / 3` ki jagah `left / 2` ya `left` lagaana.
- Zone border me 1 ki galti, jisse zone ka aakhri martaban agle zone me gina jaata hai.

Is chapter ke related problems: `three-colour-flags` (one-pass partition jo 3 kismein sort karta hai), `min-swaps-permutation-sort` (sabse kam swaps jab har value alag ho, `n - cycles`) aur `cyclic-sort-roll-calls` (swaps se har value ko uske apne index par rakhna).

Interview follow-ups:

- **Agar 3 ki jagah `k` kismein hon to?** Table `k × k` hai, aur zones ke beech teer abhi bhi loops me bant te hain, par ab loops `k` tak kisi bhi length ke ho sakte hain. Yahan ki tarah pehle saare 2-loops lo. Lambe loops ke liye ab koi seedha formula nahi, aur bade `k` ke liye koi tez tareeka maaloom nahi; chhote `k` ke liye table par search chalta hai.
- **Agar sirf padosi martaban swap ho sakein to?** Tab inversions gino: har martaban ke liye, uske daayein chhoti kism ke martaban. 3 kismon ke saath ye 3 running counters se O(n) hai, aur ginti ko 64 bits chahiye.
- **Agar interviewer khud swaps chahe to?** Har (kism, zone) group ki positions 6 lists me ikattha karo (diagonal se bahar ke 6 cells). Lists se trades ke jode banao, phir har 3 ke loop ko 2 swaps se suljhao. O(n).
- **Agar shelf ka kram 1, 2, 3 ki jagah 3, 1, 2 ho to?** Sirf zone borders badalte hain. Zones maange gaye kram me nikaalo; table aur formula wahi rehte hain.
- **Yahan O(1) space kahan hai?** Table ka size fixed hai, `n` kuch bhi ho. Interview me aise kaho: "Main array ko 9 gintiyon me simet deta hoon, to extra space constant hai, aur main input nahi badalta."

**Revision card:** gintiyon se zones; table `c[x][y]` = zone `y` me kism `x`; jawab = 3 `min(c[x][y], c[y][x])` + `2 · left / 3`; O(n) time, 9 counters; Dutch flag sort karta hai, par sabse kam swaps me nahi.

**Jab barabar elements apne zone me kahin bhi ja sakein, to har ek ko (kism, zone) se batao: pehle trades gino, aur bache har 3 ke loop ke liye 2 swaps do.**
