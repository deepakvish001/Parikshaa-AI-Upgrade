## Samasya

**Tiles ki ek row ke rang `c[1..n]` aur patti ki lambai `k` di hai. Sabse kam repaints print karo jo `k` lagaataar tiles ki kisi patti ko poori ek rang ki bana dein.**

```
Input:
8 4
6 1 6 3 6 3 3 3

Output:
1
```

4 tiles ki pattiyan hain `6 1 6 3`, `1 6 3 6`, `6 3 6 3`, `3 6 3 3` aur `6 3 3 3`. Unka sabse aam rang 2, 2, 2, 3 aur 3 baar aata hai, to inhe 2, 2, 2, 1 aur 1 repaints chahiye. Sabse achha 1 hai.

## Samasya samjho

Turant code par mat koodo. Statement me 2 choices chhupi hain: **kaunsi patti** aur **kaunsa rang**. Chalo ek-ek karke lete hain.

- **Ek patti** lagaataar `k` tiles hai: index `s` se `s + k - 1`. `n - k + 1` pattiyan hain.
- **1 fixed patti ke liye, use kis rang ka banna chahiye?** Jo tile pehle se target rang ki hai wo muft hai; baaki har tile 1 ki keemat hai. To target rang `x` ke saath patti ki keemat `k - (tiles of colour x in the strip)` hai. Ise chhota karne ke liye wo rang chuno jiski patti me **sabse zyada** tiles hain.
- **To patti ki keemat `k - maxf` hai,** jahan `maxf` uske andar kisi bhi rang ki sabse badi ginti hai.
- **Jawab saari pattiyon par sabse chhoti keemat hai.** Yaani `k` minus kisi bhi patti ka sabse bada `maxf`.

Kya sabse achha target rang aisa ho sakta hai jo patti me hai hi nahi? Tab saari `k` tiles dobara rangi jaati hain, jo kam se kam 1 tile rakhne se kabhi behtar nahi. To humein sirf andar ke rang chahiye.

Ye raha Sample 1 ek table me:

| start (0-based) | patti | ginti | maxf | keemat `k - maxf` |
|---|---|---|---|---|
| 0 | 6 1 6 3 | 6: 2, 1: 1, 3: 1 | 2 | 2 |
| 1 | 1 6 3 6 | 6: 2, 1: 1, 3: 1 | 2 | 2 |
| 2 | 6 3 6 3 | 6: 2, 3: 2 | 2 | 2 |
| 3 | 3 6 3 3 | 3: 3, 6: 1 | 3 | 1 |
| 4 | 6 3 3 3 | 3: 3, 6: 1 | 3 | 1 |

Sabse chhoti keemat 1 hai. Row 2 dekho: 2 rang, har ek ki 2 tiles. Wahan "doosra rang" dobara rangne ki keemat 2 hai, 1 nahi. Rangon ki ginti keemat tay nahi karti; sabse badi ginti karti hai.

> **Note:** Track karne wali cheez hai "window ke andar kisi bhi rang ki sabse badi ginti", na ki "andar kitne rang hain". Inhe milaana aasaan hai, kyunki dono same frequency table se aate hain. Pehla keemat tay karta hai; doosra sirf uski ek neeche ki had deta hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n, k and c[1..n] -> slide 1 window of k tiles -> keep the largest colour count maxf -> answer = min of k - maxf
```

### Input ke sawaal

- Kitni tiles? **1 se 2 · 10^5 tak.**
- Patti kitni lambi? **1 se `n` tak.** `k = 1` ke saath har patti 1 tile hai aur jawab 0 hai. `k = n` ke saath sirf 1 patti hai.
- Rang ka number kitna bada? **1 se 10^9 tak.** Seedhe array index karne ke liye bahut bada, to hum rang compress karte hain ya map use karte hain.
- Kya 2 rang sabse zyada tiles ke liye tie kar sakte hain? **Haan.** Tab koi bhi ek rakha ja sakta hai; keemat same hai.

### Output ke sawaal

- Kitne numbers? **Theek 1.**
- Kitna bada ho sakta hai? Zyada se zyada `k - 1`, kyunki har patti me kisi rang ki kam se kam 1 tile hai. Ye `int` me aata hai.
- Kya ye 0 ho sakta hai? **Haan,** jab bhi koi patti pehle se 1 rang ki ho, jaise jab `k = 1`.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain. Yahan se hum 0-based indexes use karte hain: tile 1 index 0 hai, aur index `i` par khatam hone wali patti index `i - k + 1` se `i` tak hai.

**Example 1:** Sample 1, `c = 6 1 6 3 6 3 3 3`, `k = 4` → `1`.

**Kyun ye example?** Sabse aam rang badalta hai: shuru me 6 hai aur ant me 3, aur beech me 6 aur 3 tie karte hain. Isme ek pal aisa bhi hai jahan sabse badi ginti ko **neeche** jaana padta hai: jab patti `6 1 6 3` se `1 6 3 6` par jaati hai, purana 6 nikalne se pehle ek 6 aata hai, to ek pal ke liye rang 6 ki 3 tiles lagti hain. Laaparwaah program wo 3 rakh leta hai aur aakhir me 0 print karta hai.

**Example 2:** `c = 1 1 4 4 9`, `k = 4` → `2`.

**Kyun ye example?** Patti `1 1 4 4` me sirf 2 rang hain, phir bhi use 2 repaints chahiye. Jo hal kehta hai "repaints = rang - 1" wo 1 print karta hai.

**Example 3:** `c = 7 7 7 7 7 7`, `k = 3` → `0`.

**Kyun ye example?** Har patti pehle se 1 rang ki hai. Jawab 0 hai, aur jo program apni sabse badi ginti ko `k` se aage jaane deta hai wo negative number print karega.

**Example 4:** `c = 5 5 5 2 9 2 9`, `k = 3` → `0`.

**Kyun ye example?** Sabse achhi patti bilkul pehli wali hai, aur uske baad rang 5 hamesha ke liye chala jaata hai. Baad ki pattiyon ki sabse badi ginti sirf 2 hai. Pehli window check honi chahiye, aur 5 ke jaane par sabse badi ginti girni chahiye.

Chalo index 0 se shuru karke Example 1 haath se nikaalte hain. Hum `f[colour]` rakhte hain, andar har rang ki ginti, aur `maxf`. Har step pehle tile `i` jodta hai; phir, agar `i ≥ k`, tile `i - k` hataata hai. To ek pal ke liye, jodne aur hataane ke beech, window me `k + 1` tiles hoti hain.

- Index 0, rang 6 andar: `f = {6: 1}`, `maxf = 1`. Bhari nahi.
- Index 1, rang 1 andar: `f = {6: 1, 1: 1}`, `maxf = 1`. Bhari nahi.
- Index 2, rang 6 andar: `f[6] = 2`, `maxf = 2`. Bhari nahi.
- Index 3, rang 3 andar: `f = {6: 2, 1: 1, 3: 1}`, `maxf = 2`. Pehli baar bhari: patti 0 se 3 ki keemat `4 - 2 = 2`. **Best: 2.**
- Index 4, rang 6 andar: `f[6] = 3`, `maxf = 3`. Ye 3 5 tiles ginta hai, index 0 se 4. Ab index 0, ek 6, bahar: `f[6] = 2`. **Kya `maxf` abhi bhi 3 hai?** Asli window `1 6 3 6` me kisi rang ki 3 tiles nahi. `maxf` ko 2 par girna hoga. Keemat `4 - 2 = 2`. Best abhi bhi 2.
- Index 5, rang 3 andar: `f[3] = 2`. Index 1, ek 1, bahar: `f[1] = 0`. Window `6 3 6 3`: 6 aur 3 dono ki 2, `maxf = 2`. Keemat 2.
- Index 6, rang 3 andar: `f[3] = 3`, `maxf = 3`. Index 2, ek 6, bahar: `f[6] = 1`. Window `3 6 3 3`: `maxf = 3`. Keemat 1. **Best: 1.**
- Index 7, rang 3 andar: ek pal ke liye `f[3] = 4`, `maxf = 4`. Index 3, ek 3, bahar: `f[3] = 3`, to `maxf` wapas 3 par girta hai. Window `6 3 3 3`: keemat 1. Best 1 hi rehta hai.

Jawab 1 hai. Is run me 2 baar `maxf` ko hataane ke baad neeche jaana pada. Upar jaana aasaan hai (nayi ginti se compare karo). Neeche jaana hi poori mushkil hai.

Observations:

- **Tile jodna sirf `maxf` badha sakta hai, aur sirf us rang ki nayi ginti tak.** To `x` jodne ke baad `maxf = max(maxf, f[x])` kaafi hai.
- **Tile hataana `maxf` ko zyada se zyada 1 ghata sakta hai.** Sirf 1 rang ki ginti badalti hai, aur sirf 1 se. Agar wo rang akela tha jiski `maxf` tiles thi, to nayi sabse badi ginti `maxf - 1` hai (wahi rang ab uske paas hai). Warna `maxf` wahi rehta hai.
- **To humein jaanna hai: kitne rangon ki theek `maxf` tiles hain?** Agar tile nikalne par ye 0 ho jaaye, to `maxf` 1 neeche jaata hai.
- **"Ginti ki ginti" iska jawab deti hai.** `cnt[c]` rakho = window me theek `c` tiles wale rangon ki sankhya. Tab "kya koi aur `maxf` par hai?" bas `cnt[maxf] > 0` hai.

**Pehle ek galat mod.** Pehla natural program `f` rakhta hai aur har jod par `maxf` badhata hai, par use ghataane ka koi tareeka nahi, to kabhi nahi ghataata. Example 1 par index 4 par 6 ki ginti thodi der 3 tak pahunchti hai, `maxf` 3 ho jaata hai, aur 3 hi rehta hai. Patti `1 6 3 6` ki keemat tab `4 - 3 = 1` lagti hai. Index 7 par `maxf` 4 tak pahunchta hai, aur patti `6 3 3 3` ki keemat 0 lagti hai. **Par ye galat jawab deta hai!** Wo program 0 print karta hai, aur jawab 1 hai. **Seekh: sliding window ka maximum running maximum nahi hai. Jab cheezein nikalti hain, maximum gir sakta hai, aur kab, ye jaanne ke liye extra jaankari chahiye.**

**Doosra galat mod.** Koi frequency map dekhta hai aur uska size use karta hai: "patti me `distinct` rang hain, 1 rakho, baaki dobara rango: `distinct - 1`". Example 2 par patti `1 1 4 4` me 2 rang hain, to ye 1 repaint kehta hai. **Par ye galat jawab deta hai!** `1 1 4 4` ko poora ek rang banane me 2 repaints lagte hain. **Seekh: "baaki rang dobara rango" ka matlab unki har tile dobara rango. Tiles gino, rang nahi: keemat `k - maxf` hai.**

**Teesra galat mod, check ke pal ke baare me.** Jo program patti ko jodne ke theek baad check karta hai, nikalne wali tile hataane se pehle, wo `k + 1` tiles dekhta hai. Uska `maxf` `k + 1` ho sakta hai (Example 3 `3 - 4 = -1` deta hai). **Seekh: window ko sirf tab check karo jab usme theek `k` tiles hon: hataane wale step ke baad, apne alag `if (i >= k - 1)` me.**

### Brute force

Seedha tareeka: har patti ke liye uske rang shuru se gino.

```
best = k
for s = 0 .. n - k:
    clear the counts
    top = 0
    for j = s .. s + k - 1:
        f[c[j]] += 1
        top = max(top, f[c[j]])
    best = min(best, k - top)
print best
```

Ye saaf taur par sahi hai: har patti akele gini jaati hai, aur `k - top` uski keemat hai.

Kitna slow hai? `n - k + 1` pattiyan, har ek me `k` tiles, plus ginti saaf karna: lagbhag `2 · (n - k + 1) · k` steps. `n = 2 · 10^5` aur `k = 10^5` ke saath ye lagbhag `2 · 10^10` hai, aur C++ version (compressed rang aur seedhe array ke saath bhi) 1 second ki limit ke saamne 5 seconds se zyada chalta hai. Chhote tests ke checker ke roop me ye theek hai.

Barbaadi kahan hai? Padosi pattiyan `k - 1` tiles share karti hain, aur unki ginti theek 2 jagah alag hai: jo rang aaya aur jo rang gaya. Brute force saari `k` dobara ginta hai.

### Optimal

1 window slide karo aur 3 cheezein rakho:

- `f[x]`: rang `x` ki kitni tiles andar hain.
- `cnt[c]`: kitne rangon ki andar theek `c` tiles hain (`c ≥ 1` ke liye).
- `maxf`: sabse bada `c` jiska `cnt[c] > 0` hai.

**Rang `x` jodo** (tile `i` andar aati hai):

```
cnt[f[x]] -= 1      (if f[x] > 0)
f[x] += 1
cnt[f[x]] += 1
maxf = max(maxf, f[x])
```

**Rang `y` hatao** (tile `i - k` bahar jaati hai, sirf jab `i ≥ k`):

```
cnt[f[y]] -= 1
if f[y] == maxf and cnt[maxf] == 0: maxf -= 1
f[y] -= 1
cnt[f[y]] += 1      (if f[y] > 0)
```

**Check** (jab `i ≥ k - 1`): window me theek `k` tiles hain, to `best = min(best, k - maxf)`.

`maxf - 1` sahi nayi value kyun hai? Hataaye gaye rang `y` ki `maxf` tiles thi aur ab `maxf - 1` hain, to kisi rang ki `maxf - 1` hain. Ab kisi rang ki `maxf` nahi (yahi `cnt[maxf] == 0` kehta hai), aur kisi rang ki `maxf` se zyada nahi, kyunki `maxf` sabse bada tha. To nayi sabse badi theek `maxf - 1` hai.

Chalo Example 1 ke wo steps chalaate hain jo maayne rakhte hain, `cnt` ko `count: colours` ki tarah likhkar:

| i | andar | bahar | baad me f | baad me cnt | maxf | keemat |
|---|---|---|---|---|---|---|
| 3 | 3 | - | 6: 2, 1: 1, 3: 1 | 1: 2, 2: 1 | 2 | 2 |
| 4 | 6 | 6 | 6: 2, 1: 1, 3: 1 | 1: 2, 2: 1 | 3 → 2 | 2 |
| 5 | 3 | 1 | 6: 2, 3: 2 | 2: 2 | 2 | 2 |
| 6 | 3 | 6 | 6: 1, 3: 3 | 1: 1, 3: 1 | 3 | 1 |
| 7 | 3 | 3 | 6: 1, 3: 3 | 1: 1, 3: 1 | 4 → 3 | 1 |

`i = 4` par 6 jodne se `f[6] = 3`, `cnt[3] = 1` aur `maxf = 3` hota hai. Purana 6 hataane se `cnt[3]` wapas 0 hota hai, aur kyunki 3 `maxf` tha, wo 2 par girta hai. `i = 5` par rang 1 ginti 1 → 0 ke saath nikalta hai; wo `maxf` par nahi tha, to wahan kuch nahi badalta. `i = 7` par same rang aata bhi hai aur jaata bhi, `maxf` ek pal ke liye 4 tak badhta hai aur wapas 3 par girta hai.

**Compression.** Rang `10^9` tak jaate hain, to arrays ke liye har rang ko ek chhote index se badlo: copy karo, sort karo, duplicates hatao, aur binary search se har rang ko uski position se badlo. Tab `f` size `m` ka array hai (alag rangon ki ginti) aur `cnt` size `k + 2` ka array (jodne aur hataane ke beech ek pal ke liye ginti `k + 1` tak ja sakti hai). `f` ke liye hash map bhi chalta hai; `cnt` hamesha seedha array hai, kyunki ginti chhoti hai.

> **Note:** Pehle hataakar aur baad me jodkar tum `k + 1` wala pal bacha sakte ho. Tab har ginti zyada se zyada `k` rehti hai. Dono order `cnt` rule ke saath chalte hain. Jo nahi chalta wo hai jodne aur hataane ke beech window check karna.

**C++.**

```cpp
// a[i] already compressed to 0..m-1
vector<int> f(m, 0), cnt(k + 2, 0);
int maxf = 0, best = k;
for (int i = 0; i < n; i++) {
    int x = a[i];                         // tile i comes in
    if (f[x] > 0) cnt[f[x]]--;
    f[x]++;
    cnt[f[x]]++;
    maxf = max(maxf, f[x]);
    if (i >= k) {
        int y = a[i - k];                 // tile i - k goes out
        cnt[f[y]]--;
        if (f[y] == maxf && cnt[maxf] == 0) maxf--;
        f[y]--;
        if (f[y] > 0) cnt[f[y]]++;
    }
    if (i >= k - 1) best = min(best, k - maxf);
}
```

**Java.**

```java
// a[i] already compressed to 0..m-1
int[] f = new int[m], cnt = new int[k + 2];
int maxf = 0, best = k;
for (int i = 0; i < n; i++) {
    int x = a[i];                         // tile i comes in
    if (f[x] > 0) cnt[f[x]]--;
    f[x]++;
    cnt[f[x]]++;
    maxf = Math.max(maxf, f[x]);
    if (i >= k) {
        int y = a[i - k];                 // tile i - k goes out
        cnt[f[y]]--;
        if (f[y] == maxf && cnt[maxf] == 0) maxf--;
        f[y]--;
        if (f[y] > 0) cnt[f[y]]++;
    }
    if (i >= k - 1) best = Math.min(best, k - maxf);
}
```

Java me compression hai `a.clone()`, `Arrays.sort`, ek loop jo har value ki pehli copy rakhta hai, aur har tile ke liye `Arrays.binarySearch(ids, 0, m, a[i])`. Poore programs neeche tabs me hain.

**Ye sahi kyun hai?** Har poore step ke baad `f` window ki asli ginti rakhta hai, kyunki har tile ek baar judi aur `k` steps baad ek baar hati. `cnt[c]` un rangon ki sankhya hai jinka `f` `c` ke barabar hai, kyunki kisi `f` value ka har badlaav us rang ko 1 bucket se agle me le jaata hai. `maxf` sabse bada `c` hai jiska `cnt[c] > 0` hai: ye har us jod par badhta hai jo ise peeche chhode, aur theek 1 girta hai jab bhi uska bucket khaali hota hai, jo (upar dikhaaya) hataane par sabse badi ginti badalne ka akela tareeka hai. To har check par `k - maxf` patti ki asli keemat hai, aur `best` saari `n - k + 1` pattiyon par sabse chhoti.

**`cnt` ko dekhne ka ek aur tareeka.** Rangon ko seedhiyon par khade logon ki tarah socho, har koi apni ginti wali seedhi par. Tile jodna 1 insaan ko 1 seedhi upar le jaata hai; hataana 1 insaan ko 1 seedhi neeche. `maxf` sabse oonchi seedhi hai jis par koi khada hai. Jab aakhri insaan oopar wali seedhi chhodta hai, wo sirf 1 neeche ja sakta hai, to naya top 1 seedhi neeche hai. `cnt` bas "har seedhi par kitne log khade hain" hai.

**Complexity ke dabbe.** Brute force O(n · k) hai. Behtar kya ho sakta hai? Gintiyon ka ek multiset, ya lazy deletion wala heap, bhi har step O(log n) me window maximum deta. Ginti ki ginti ise O(1) me karti hai, kyunki gintiyan ek baar me sirf 1 badalti hain. Compression ek baar O(n log n) leta hai. Hum O(n) ko nahi hara sakte, kyunki har tile padhni hi padti hai.

## Code likho

Agar 3 arrays aur seedhiyan saaf hain, to code chhota hai. Pehle sanity checks:

- Kya `cnt` `k + 1` ki ginti ke liye kaafi bada hai (agar hataane se pehle jodte ho)?
- Jodne par, kya rang bucket `f[x]` se bucket `f[x] + 1` me jaata hai, aur kya `maxf` badhta hai?
- Hataane par, kya `maxf` sirf tab ghatta hai jab nikalne wala rang `maxf` par tha aur uska bucket ab khaali hai?
- Kya `maxf` `f[y]` badalne se pehle ghataaya jaata hai, taaki tum purani ginti compare karo?
- Kya window sirf tab check hoti hai jab usme theek `k` tiles hon?
- Kya keemat `k - maxf` hai, rangon ki ginti minus 1 nahi?

**Input size ke baare me.** Sabse bade tests me 2 · 10^5 tiles aur lagbhag 800 KB tak input hai, to C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, aur Java chhoti `In` class (ek `BufferedReader` ek `StringTokenizer` ke saath). Output 1 number hai.

**Brute force ke saath test karo.** Is structure me 4 chhote updates hain jo sahi order me hone chahiye, to stress test 5 minute ke laayak hai. `n` 12 tak, rang 1 se 3 tak (taaki gintiyan khoob hilein), aur har `k` ke saath rows banao; brute force se milao; pehle farak par ruko. Humara reference aise 1500 tests pass kar gaya. Jo version `maxf` ghataana bhoolta hai wo pehle kuch darjan me fail hota hai, aur jo version jodne aur hataane ke beech check karta hai wo `k + 1` barabar tiles wali kisi bhi row par fail hota hai.

[[code-tabs]]

C++, Java aur C versions rang compress karte hain aur seedhe arrays use karte hain. Python aur JavaScript versions `f` ko dictionary ya `Map` me aur `cnt` ko list me rakhte hain; unme jis rang ki ginti 0 par girti hai wo value 0 ke saath apni key rakhta hai. Yahan ye nuksaan nahi karta, kyunki `f` ka size koi nahi padhta; sirf `cnt` aur `maxf` jawab tay karte hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. `maxf` dekho: tile aane par ye badhta hai, aur 2 baar tile jaane ke baad ise wapas girna padta hai.

[[visual:most-common-dry-run]]

Pehli 3 bhari pattiyon ki keemat 2 hai. Teesra 6 ek pal ke liye `maxf` ko 3 banata hai, aur purane 6 ka hatna use wapas 2 par laata hai. Phir rang 3 ki 3 tiles hoti hain, aur aakhri 2 pattiyon ki keemat 1 hai. Jawab 1 hai.

**Time complexity:** compression ke liye O(n log n), phir slide ke har step ke liye O(1), to kul O(n log n), ya compression ki jagah hash map ke saath expected O(n). `n = 2 · 10^5` ke liye ye kuch million seedhe steps hain, brute force ke `2 · 10^10` tak ke saamne.

**Space complexity:** rangon ke liye O(n), `f` ke liye O(m) aur `cnt` ke liye O(k).

Dilchasp observations:

- **Window ki keemat `k - maxf` hai.** Bahumat rakho, baaki dobara rango. Rangon ki ginti keemat nahi hai.
- **Window maximum ko neeche jaane ka raasta chahiye.** Running maximum sirf chadhta hai. Window me cheezein nikalti hain, aur tumhe jaanna hota hai ki top abhi bhi bhara hai ya nahi.
- **Gintiyan 1 se hilti hain, to top zyada se zyada 1 hilta hai.** Isiliye yahan seedhi ginti ki ginti heap ko harati hai.
- **Andar aur bahar ka order tay karta hai ki tum kya padh sakte ho.** Jodne aur hataane ke beech window me `k + 1` tiles hain; tab kabhi keemat mat lagao.
- **Ek dilchasp baat.** Agar tum jodne se pehle hataate ho, aur tumhe sirf saari windows par sabse chhoti keemat chahiye, to kabhi na ghataaya gaya `maxf` bhi sahi aakhri jawab deta hai: uski value hamesha ab tak ki kisi asli window me dekhi gayi sabse badi ginti hai, to `k - maxf` tabhi girta hai jab koi asli window utni achhi ho. Mashhoor "`t` badlaav ke baad sabse lamba run" trick isi ka use karti hai. Ye usi pal toot jaati hai jab tum hataane se pehle jodte ho, ya har window ki keemat chahiye. Jab tak apne loop ke liye prove na kar sako, is par bharosa mat karo.

Humne kaise test kiya:

- Brute force ne, har patti dobara ginkar, har chhota test check kiya.
- Sample 1, `peak` tests (1 hissa jahan rang 1 bahut aam hai, phir wo chala jaata hai) aur `skew` tests wo `maxf` pakadte hain jo kabhi neeche nahi jaata.
- Sample 2 aur rangon ke jodon wale edge tests "rang - 1" pakadte hain.
- Example 3 (har jagah 1 rang) wo check pakadta hai jo window ko `k + 1` tiles ke saath dekhta hai.
- `k = 1`, `k = n` aur `10^9` tak ke rangon wale tests limits ke sire aur compression dekhte hain.
- `6 · 10^4` aur `10^5` ke beech `k` ke saath 2 · 10^5 tiles har patti ki dobara ginti pakadti hain.

Aam galtiyan:

- Jodne par `maxf` badhana par hataane par kabhi na ghataana.
- Sabse badi ginti ki jagah rangon ki ginti use karna.
- `f[y]` badalne ke baad `maxf` ghataana, taaki comparison nayi ginti use kare.
- `cnt` ka size `k` rakhna jabki ginti ek pal ke liye `k + 1` tak ja sakti hai.
- Jodne aur hataane ke beech window check karna.
- `10^9` tak ke rangon se seedhe array index karna.

Is chapter ki related problems: `exact-d-distinct-windows` (wahi sliding frequency table, keys ki ginti track karti hui), `min-recolor-k-run` (sirf 2 rang, jahan sabse badi ginti bas 1 rang ki sliding ginti hai) aur `window-all-distinct-count` (wo windows jahan har ginti 1 hai).

Interview follow-ups:

- **Agar har patti ki keemat print karni ho, sirf best nahi?** Har check par `k - maxf` print karo. Ab `maxf` ko sahi ghataana zaroori hai; koi shortcut kaam nahi aata.
- **Agar patti ki lambai azaad ho, aur tumhare paas `t` repaints ka budget ho: sabse lambi kaunsi patti ek rang ki bana sakte ho?** 2 pointers use karo: right sira badhao, aur left sira tab tak chhota karo jab tak `length - maxf > t`. Yahin observations wali kabhi na ghatne wali `maxf` trick chamakti hai.
- **Agar sirf 2 rang hon?** Tab `maxf` hai `max(count of colour A, k - count of colour A)`, ek seedhi sliding ginti. Ye `min-recolor-k-run` hai.
- **Agar rang `x` ko rang `y` me rangne ki keemat `w(x, y)` ho?** Target `y` me patti ki keemat `sum over x of f[x] · w(x, y)` hai. Kam rangon ke saath tum slide karte hue har `y` ke liye wo jod rakh sakte ho.
- **Agar tiles ek circle banayein?** Pehli `k - 1` tiles ko ant me jodo aur lambi row par slide karo, sirf wo windows check karte hue jo asli row me shuru hoti hain.

**Revision card:** window ki keemat = `k - maxf`; `f[x]` aur `cnt[c]` rakho; jodo: `x` ko 1 bucket upar le jaao, `maxf = max(maxf, f[x])`; hatao: agar `y` `maxf` par tha aur bucket khaali ho, `maxf--`, phir `y` ko neeche le jaao; sirf bhari windows check karo; compression ke baad O(n).

**Sliding window ke andar maximum ko girne ki ijaazat honi chahiye: itni jaankari rakho, yahan ginti ki ginti, ki pata chale kab oopar ki seedhi khaali hai.**
