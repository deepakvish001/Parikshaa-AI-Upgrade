## Samasya

**`n` dino ke bhaav `a[1..n]` diye hain. `i ≤ j` aur `a[i] ≤ a[j]` wale saare dino ke jodon me sabse bada `j - i` nikalo: vyapaari pyaaz kitni der tak rakh sakta hai aur phir bhi bina ghaate ke bech sakta hai.**

```
Input:
6
7 3 8 2 4 5

Output:
4
```

Din 2 ko 3 par khareedna aur din 6 ko 5 par bechna ghaata nahi hai, aur ye `6 - 2 = 4` din rakhta hai. Din 1 ko 7 par khareedna sirf din 3 (bhaav 8) tak chalta hai, jo 2 din hai. Koi jodaa isse door nahi, to jawab 4 hai.

Ye ek checkpoint problem hai. Statement kisi technique ka zikr nahi karta. Tumhara pehla kaam ye dekhna hai ki sawaal is module ka kaunsa tool maang raha hai.

## Samasya samjho

Turant code par mat koodo. Task ko apne shabdon me dobara kaho aur har shart check karo.

Hum 2 din chunte hain, khareedne ka din `i` aur bechne ka din `j`, **`i ≤ j`** ke saath: khareedne se pehle bech nahi sakte. Jodaa allowed hai jab **`a[i] ≤ a[j]`**: bechne ka bhaav khareedne ke bhaav se kam nahi. Allowed jodon me hume **sabse bada fark `j - i`** chahiye. Hum sirf wo fark print karte hain.

Wo details jo output tay karti hain:

- **`≤`, `<` nahi.** Same bhaav par bechna theek hai. Barabar bhaav wale 2 din ek allowed jodaa banaate hain.
- **`i = j` allowed hai.** Ye 0 din ka intezaar hai, aur hamesha allowed hai, kyunki `a[i] ≤ a[i]`. To jawab kabhi negative nahi aur kabhi "koi jawab nahi" nahi.
- **Hum fark print karte hain, din nahi.** Agar kai jode sabse bade fark tak pahunchein, to fark nahi padta kaunsa.
- **Jode ko sabse sasta khareed ya sabse mehenga bech nahi hona chahiye.** Hume munaafe ki parwaah hi nahi. Sirf "ghaata nahi" aur "jitna ho sake door".

Idea pakka karne ke liye kuch chhote cases:

- `9 7 4 1`: bhaav har din girta hai. `i < j` wala har jodaa ghaata hai. Jawab 0.
- `3 3`: barabar bhaav. Jawab 1.
- `1 2 3 4 5`: badhta hua. Din 1 aur din 5 chalte hain. Jawab `n - 1 = 4`.

Hal ka dhaancha, hal jaanne se pehle:

```
read a -> for every pair i <= j with a[i] <= a[j], look at j - i -> keep the largest -> print
```

> **Note:** Checkpoint me jab problem **positions ke jodon** ke baare me unki **values** par shart ke saath poochhe, to sabse pehle 2 sawaal poochho: "Kya positions ka kram maayne rakhta hai?" (yahan haan, `i ≤ j`) aur "Mujhe jodaa chahiye, ya uske baare me sirf ek number?" (yahan sirf fark). Ye jawab ek saath bahut se tools hata dete hain.

### Input ke baare me sawaal

- Kitne din? **1 se 2 · 10^5 tak.**
- Bhaav kitna bada? **0 se 10^9 tak.** Hum bhaav sirf compare karte hain, kabhi jodte nahi, to overflow nahi.
- Kya bhaav dohra sakte hain? **Haan.** Dohraav maayne rakhta hai, kyunki barabar bhaav allowed jode hain.
- Kya list sorted hai? **Nahi.** Ye aazaadi se upar-neeche jaati hai.

### Output ke baare me sawaal

- Sabse chhota jawab? **0,** jab bhaav har din strictly gire.
- Sabse bada jawab? **`n - 1`,** jab `a[1] ≤ a[n]`.
- Kya jawab hamesha hai? **Haan,** `i = j` hamesha chalta hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se nikaalte hain.

**Example 1:** `7 3 8 2 4 5` → 4.

**Kyun ye example?** Sabse accha jodaa (din 2, din 6) pehla din use nahi karta, aur sabse sasta din (din 4, bhaav 2) bhi nahi. Dono "zaahir" shortcuts yahan ya iske kareebi bhaiyon par fail hote hain.

**Example 2:** `9 7 4 1` → 0.

**Kyun ye example?** `i < j` wala koi jodaa allowed nahi. Jawab sirf `i = j` se aata hai. Ye check karta hai ki hum jawab 0 se shuru karte hain aur kuch negative print nahi karte ya crash nahi hote.

**Example 3:** `5 8 1 2 5` → 4.

**Kyun ye example?** Din 1 aur din 5 ka bhaav same hai. `≤` ki jagah `<` ke saath ye jodaa kho jaata hai aur jawab 2 par gir jaata hai (din 3 ko 1 se din 5 ko 5 tak).

**Example 4:** `9 2 5 3 1` → 2.

**Kyun ye example?** Sabse accha jodaa, din 2 (bhaav 2) aur din 4 (bhaav 3), strictly andar hai. Din 1 sabse mehenga hai, to baad ke kisi se nahi judta. Din 5 sabse sasta hai, to pehle ka koi usse nahi judta. Jo idea sirf kinaare chhoone wale jode aazmaata hai, use yahan 0 milta hai.

Example 1 par index 0 se shuru karke, har khareedne ke din ke liye sabse door wala bechne ka din likho jo ghaata na ho:

- Din 1 (7): baad ke din jo kam se kam 7 hain, din 3 (8). Sabse door din 3, fark 2.
- Din 2 (3): baad ke din jo kam se kam 3 hain, din 3, 5, 6. Sabse door din 6, fark 4.
- Din 3 (8): baad ka koi din kam se kam 8 nahi. Sirf khud, fark 0.
- Din 4 (2): din 5 aur 6. Sabse door din 6, fark 2.
- Din 5 (4): din 6. Fark 1.
- Din 6 (5): sirf khud, fark 0.

Sabse bada 4 hai. Shabdon me yahi brute force hai: har `i` ke liye sabse door wala `j` dhoondho.

Ab pehchaan ka kadam. Kaunse shabd kis tool ki taraf ishaara karte hain?

- **"dino ke jode `i ≤ j`" aur "sabse bada `j - i`"**: hume 2 indices chahiye jo jitna ho sake door hon. Door matlab `i` jitna ho sake **baayen** aur `j` jitna ho sake **daayen**.
- **"`a[i] ≤ a[j]`"**: ek shart jo aasaani se poori hoti hai jab `a[i]` **chhota** ho aur `a[j]` **bada**.
- Sab milaakar: baayen sire `i` ke liye sabse acchi cheez hai **`i` ya usse pehle kahin ek chhota bhaav**. Daayen sire `j` ke liye sabse acchi cheez hai **`j` ya uske baad kahin ek bada bhaav**. "Baayen se ab tak ka sabse chhota" ek **prefix minimum** hai. "Daayen se ab tak ka sabse bada" ek **suffix maximum** hai. Ye is module ke prefix sums ke running-value wale rishtedaar hain.
- **Index badhne par dono helpers sirf neeche jaate hain**, aur hume ek hi taraf chalte 2 indices chahiye. Ye **2 pointers** ke saath-saath aage chalne ki jagah hai.

Observations:

- **Jawab kam se kam 0 hai** (`i = j`), to `best` 0 se shuru ho sakta hai.
- **Agar jodaa (i, j) allowed hai, to fark `j - i` ek candidate hai.** `i` ko baayen ya `j` ko daayen le jaana sirf madad karta hai, jab tak jodaa allowed rahe.
- **Sabse acche jode ke baayen koi sasta din ya daayen koi mehenga din nahi hota.** Agar din `i' < i` me `a[i'] ≤ a[i]` hota, to `(i', j)` allowed aur zyada door hota. To sabse accha `i` ek "ab tak ka naya low" hai, aur sabse accha `j` ek "daayen se naya high".
- **Poore me sabse sasta din hamesha sabse acchi khareed nahi hota,** aur pehla din hamesha shaamil nahi hota. Example 1 aur Example 4 dono dikhate hain.

### Brute force

Seedha tareeka har jodaa aazmaata hai.

```
best = 0
for i = 1 to n:
    for j = i to n:
        if a[i] <= a[j] and j - i > best:
            best = j - i
print best
```

Ye saaf sahi hai: har allowed jodaa dekhta hai aur sabse bada fark rakhta hai. Ye `j` ko `i` se shuru karta hai, to 0 din ka intezaar shaamil hai, aur `best = 0` usse milta hai.

Kitna dheema hai? Lagbhag `n^2 / 2` jode. `n = 2 · 10^5` par ye **2 · 10^10 jode** hain. C++ me hamare sabse bade test par humne 10 second se kaafi zyada naapa, jabki limit 1 second hai. Chhote tests par ye accha checker hai; yahi hamara `brute.py` hai.

Ek chhota speed-up hai `j` ko daayen se scan karna aur pehle allowed din par ruk jaana, kyunki is `i` ke liye wahi sabse door hai. Random bhaavon par ye jaldi rukta hai. Par jo bhaav lagbhag har din girte hain, unme zyaadatar `i` ko kuch nahi milta aur wo poori poonch scan karte hain, to worst case ab bhi lagbhag `n^2 / 2` hai. Jo speed-up data par nirbhar ho, wo ilaaj nahi.

> **Note:** Optimize karne se pehle likho ki andar ka loop asal me kya dhoondh raha hai. Yahan ye hai "sabse door wala `j` jiska bhaav kam se kam `a[i]` ho". Agar tum "kya position `p` ya uske baad aisa `j` hai?" ka jawab O(1) me de sako, to scan rok kar chhalaang laga sakte ho.

### Optimal

Us O(1) sawaal ko mumkin banao. 2 helper arrays define karo (code me 0-based):

```
low[i]  = min(a[0], a[1], ..., a[i])        // cheapest day at or before i
high[j] = max(a[j], a[j + 1], ..., a[n - 1]) // dearest day at or after j
```

Ab mukhya baat:

**Kam se kam `j - i` fark (aur `i ≤ j`) wala allowed jodaa tabhi aur sirf tabhi hai jab `low[i] ≤ high[j]`.**

Kyun? Agar `low[i] ≤ high[j]`, to wo din `i' ≤ i` lo jahan minimum `low[i]` baitha hai aur wo din `j' ≥ j` jahan maximum `high[j]` baitha hai. Tab `a[i'] ≤ a[j']`, aur `i' ≤ i ≤ j ≤ j'`, to wo jodaa allowed hai aur uska fark `j' - i'` kam se kam `j - i` hai. Ulta, agar kisi allowed jode `(i', j')` me `i' ≤ i` aur `j' ≥ j` hai, to `low[i] ≤ a[i'] ≤ a[j'] ≤ high[j]`.

Dono me se har array 1 pass me banta hai:

```
low[0] = a[0]
for i = 1 to n - 1: low[i] = min(low[i - 1], a[i])
high[n - 1] = a[n - 1]
for j = n - 2 down to 0: high[j] = max(high[j + 1], a[j])
```

Shakal dekho. `i` badhne par `low` **kabhi upar nahi jaata**: lambe prefix ka minimum sirf waisa reh sakta hai ya gir sakta hai. `j` badhne par `high` bhi **kabhi upar nahi jaata**: chhote suffix ka maximum sirf waisa reh sakta hai ya gir sakta hai.

Ab 2 pointers chalao, `i` aur `j`, dono 0 se:

```
i = 0, j = 0, best = 0
while i < n and j < n:
    if low[i] <= high[j]:
        best = max(best, j - i)
        j = j + 1          // this j works; try farther
    else:
        i = i + 1          // no day up to i is cheap enough for j; allow a cheaper start
print best
```

Jab `low[i] ≤ high[j]`, fark `j - i` mumkin hai, to hum use record karte hain aur bade fark ke liye `j` ko daayen dhakelte hain. Jab `low[i] > high[j]`, `i` tak ka koi khareedne ka din `j` se aage ke kisi bechne ke din se nahi jud sakta, to ek hi ummeed hai ek baad wala `i`, jiska `low` chhota ho sakta hai. Har kadam 1 pointer aage karta hai, to loop zyada se zyada `2n` baar chalta hai.

Example 1 ke arrays banate hain, index 0 se:

```
day:    1  2  3  4  5  6
a:      7  3  8  2  4  5
low:    7  3  3  2  2  2
high:   8  8  8  5  5  5
```

Aur chalte hain:

- `i = 0, j = 0`: `7 ≤ 8`. Fark 0, best 0. `j` aage.
- `i = 0, j = 1`: `7 ≤ 8`. Fark 1, best 1. `j` aage.
- `i = 0, j = 2`: `7 ≤ 8`. Fark 2, best 2. `j` aage.
- `i = 0, j = 3`: `7 > 5`. `i` aage.
- `i = 1, j = 3`: `3 ≤ 5`. Fark 2, best 2. `j` aage.
- `i = 1, j = 4`: `3 ≤ 5`. Fark 3, best 3. `j` aage.
- `i = 1, j = 5`: `3 ≤ 5`. Fark 4, best 4. `j` aage; `j = 6` loop khatam karta hai.

Hum 4 print karte hain, haath ki ginti jaisa. 21 jodon ki jagah 7 kadam.

Example 4, `9 2 5 3 1`: `low = 9 2 2 2 1`, `high = 9 5 5 3 1`. `i = 0` par jodaa sirf `j = 0` (`9 ≤ 9`) ke liye chalta hai; `j = 1` par `9 > 5`, to `i` aage. `i = 1` par `low = 2` `j = 1, 2, 3` ke liye chalta hai (`2 ≤ 5, 5, 3`), fark 0, 1, 2 record karte hue. `j = 4` par `2 > 1`, to `i` aage, aur aage ke checks 2 ko kabhi nahi harate. Jawab 2.

Example 3, `5 8 1 2 5`: `low = 5 5 1 1 1`, `high = 8 8 5 5 5`. `i = 0` par har `j` ke liye `5 ≤ high[j]`, `high[4] = 5` samet: barabar theek hai. Fark 4 tak pahunchta hai.

Example 2, `9 7 4 1`, doosra chhor dikhata hai. Yahan `low = 9 7 4 1` aur `high = 9 7 4 1`: dono helpers bhaavon ke barabar hain, kyunki har din baayen se naya low aur daayen se naya high hai. Chaal `i = 0, j = 0` (`9 ≤ 9`, fark 0, `j` aage), phir `9 > 7` (`i` aage), phir `7 ≤ 7` (fark 0, `j` aage), phir `7 > 4` (`i` aage), aur isi tarah. 2 pointers kadam se kadam milaakar chadhte hain, kabhi 1 se zyada door nahi, aur best 0 rehta hai. 4 dino ke liye ye 7 kadam hain, `2n` ki seema ke kareeb.

2 helpers ko din ke upar bani **2 seedhiyon** ki tarah socho. `low` ek seedhi hai jo har baar naya sabse sasta bhaav aane par neeche utarti hai. `high` ek seedhi hai jo har baar neeche utarti hai jab hum abhi ke sabse mehenge bhaav ka aakhri din paar karte hain. Jawab `low` seedhi ke ek point se `high` seedhi ke us point tak ki sabse chaudi horizontal doori hai jo **usse neeche nahi**: `low[i] ≤ high[j]`. Kyunki dono seedhiyan sirf neeche jaati hain, ek horizontal ruler ko baayen se daayen sarkaana kaafi hai, aur wo ruler hamare pointers ka jodaa hai. Example 1 me `low` seedhi din 2 par 3 par hai, aur `high` seedhi din 6 tak 5 ya zyada par rehti hai, to ruler din 2 se din 6 tak khinchta hai.

Ye tasveer ye bhi samjhaati hai ki sirf "naye lows" aur "naye highs" kyun maayne rakhte hain. Jo din baayen se naya low nahi, wo `low` seedhi ke upar baitha hai; wo jisse bhi jud sake, seedhi par pehle wala sasta din bhi usse jud sakta hai, aur zyada door. Daayen par bhi yahi baat hai. To seedhiyan theek un dino ko phenk deti hain jo kabhi sabse acche sire nahi ban sakte.

**Ye sahi kyun hai?** 2 hisse.

Pehla, **har record kiya fark mumkin hai**, mukhya baat se: hum `j - i` sirf tab record karte hain jab `low[i] ≤ high[j]`. Saath hi `i ≤ j` hamesha rehta hai: jab `i = j`, `low[i] ≤ a[i] ≤ high[i]`, to "else" branch kabhi nahi chalti aur `i` kabhi `j` ko paar nahi karta.

Doosra, **sabse accha fark record hota hai**. Maano `(p, q)` ek optimal jodaa hai. Jab tak `i < p`, kya `j` `q` ke aage ja sakta hai? Sirf `j = q` par `i < p` ke saath ek fark record karke, jo `q - i > q - p` hota, optimum se bada ek mumkin fark. Namumkin. To jab `i` `p` tak pahunchta hai, `j ≤ q`. Wahan se, har `j ≤ q` ke liye `high[j] ≥ high[q] ≥ a[q] ≥ a[p] ≥ low[p]`, to jode ka check paas hota hai, `i` `p` par rehta hai, aur `j` `q` tak chal kar `q - p` record karta hai. Yahi tark dikhata hai ki `i` ke `p` tak pahunchne se pehle `j` ke `n` tak pahunchne se loop jaldi nahi ruk sakta.

Ab lalchaane wale galat raaste.

Pehla hai **`≤` ki jagah `<`**. Bahut se "khareedo aur becho" problems munaafa maangte hain, to strict sign aadat se nikal aata hai. Example 1 par ye ab bhi 4 print karta hai. **Lekin ye galat jawab deta hai!** Example 3 par jode (din 1, din 5) ke bhaav barabar hain, aur `<` use phenk deta hai, to program 2 print karta hai. Statement kehta hai "ghaata nahi", aur same bhaav ghaata nahi. Seekh: comparison statement ke apne shabdon se likho, phir barabar values par test karo.

Doosra hai **"sabse sasta din" shortcut**: sabse kam bhaav wale din khareedo aur aakhri din becho, kyunki har bhaav sabse kam se kam nahi. Lagta hai ki ye accha hi hoga: sabse sasti khareed kisi se bhi jud sakti hai. Par Example 1 me sabse sasta din, din 4 hai, jo fark 2 deta hai, jabki din 2 (bhaav 3) 4 deta hai. Thoda mehenga din jo kaafi **pehle** aata hai jeetta hai, kyunki hum doori naap rahe hain, munaafa nahi. Seekh: jab lakshya doori ho, to extreme value apne aap sabse accha sira nahi hoti.

Teesra hai **"sirf kinaare" shortcut**: maan lo sabse accha jodaa din 1 ya din `n` use karta hai, din 1 ke baad aa sakne wala sabse door din aur din `n` se pehle aa sakne wala sabse pehla din dhoondho, aur behtar wala lo. Ye Examples 1, 2 aur 3 par chalta hai. Example 4 par fail hota hai: din 1 (bhaav 9) baad ke kisi se nahi judta, din 5 (bhaav 1) pehle ke kisi se nahi judta, to ye 2 ki jagah 0 print karta hai. Pehle ka observation theek batata hai ki sabse acche sire kaise dikhte hain: baayen se naya low aur daayen se naya high. Wo kahin bhi baith sakte hain.

Ek lalchaane wala 2-pointer **dono siron se** bhi hai: `i = 0` aur `j = n - 1` se shuru karo, aur andar sikudo jab tak `a[i] ≤ a[j]` na ho. Dikkat ye tay karne me hai ki kaunsa sira hilaayein. `i` hilaane se din 1 har baad wale `j` ke liye phenk diya jaata hai; `j` hilaane se din `n` har pehle wale `i` ke liye. Kaccha bhaav ke saath dono me se koi safe nahi. Isi wajah se humne pehle `low` aur `high` banaye: wo dono pointers ko ek safe niyam ke saath **ek hi** disha me chalaate hain.

> **Note:** 2-pointer chaal ko ek wajah chahiye ki koi pointer kabhi peeche kyun nahi jaayega. Yahan wo wajah monotone helpers hain: `low` aur `high` kabhi nahi badhte, to ek baar `low[i] > high[j]` ho gaya, to is `i` ke liye har `j' ≥ j` bhi fail hai. Aisi wajah ke bina chaal sirf ek andaaza hai.

**C++: prefix minimum, suffix maximum, 2 pointers.**

```cpp
vector<long long> low(a), high(a);
for (int i = 1; i < n; i++) low[i] = min(low[i - 1], a[i]);
for (int j = n - 2; j >= 0; j--) high[j] = max(high[j + 1], a[j]);
int best = 0, i = 0, j = 0;
while (i < n && j < n) {
    if (low[i] <= high[j]) { best = max(best, j - i); j++; }
    else i++;
}
cout << best << "\n";
```

Copies `low(a)` aur `high(a)` `a` ke barabar shuru hoti hain, to `low[0] = a[0]` aur `high[n - 1] = a[n - 1]` pehle se set hain. `n = 1` par dono loops khaali hain, chaal ek baar fark 0 record karti hai, aur jawab 0 hai.

**Java: wahi `long[]` ke saath.**

```java
long[] low = a.clone(), high = a.clone();
for (int k = 1; k < n; k++) low[k] = Math.min(low[k - 1], a[k]);
for (int k = n - 2; k >= 0; k--) high[k] = Math.max(high[k + 1], a[k]);
int best = 0, i = 0, j = 0;
while (i < n && j < n) {
    if (low[i] <= high[j]) { best = Math.max(best, j - i); j++; }
    else i++;
}
System.out.println(best);
```

`clone()` array ki copy banata hai, to `low` badalne se `a` nahi badalta. 10^9 tak ke bhaav `int` me samaate hain, aur reference unhe sirf safety ke liye `long` me rakhta hai; jawab khud zyada se zyada `n - 1` hai aur `int` me samaata hai.

## Code likho

Plan 3 passes ka hai, to checks dishaon aur signs ke baare me hain:

- Kya `low` baayen se daayen `min` ke saath banta hai, aur `high` daayen se baayen `max` ke saath?
- Kya comparison `low[i] <= high[j]` hai, `≤` ke saath?
- Safalta par kya `j` chalta hai; asafalta par kya `i` chalta hai?
- Kya `best` 0 se shuru hota hai, taaki strictly girti list 0 print kare?
- Kya loop tab rukta hai jab koi bhi pointer `n` tak pahunche?

[[code-tabs]]

Saare 5 programs prefix minimum aur suffix maximum banate hain, phir 2 pointers ko aage chalaate hain. C saare 3 arrays ko size 2 · 10^5 ke static globals me rakhta hai. JavaScript numbers bhaav ko exact rakhte hain. Java aur C++ input ko tez readers se padhte hain, kyunki `Scanner` ya unsynced streams se 2 · 10^5 numbers dheeme padhenge.

## Jaancho aur seekho

Example 1 par code chalaate hain aur 2 pointers ko dekhte hain.

[[visual:hold-dry-run]]

`low = 7 3 3 2 2 2` aur `high = 8 8 8 5 5 5` ke saath, chaal `i` din 1 par rehte `j` ko 3 baar chalaati hai, phir `i` ko ek baar, phir `j` ko 3 baar aur. Best fark 0, 1, 2, phir 3, 4 badhta hai, aur 4 print hota hai.

**Time complexity:** O(n). Helpers banane ke 2 passes aur zyada se zyada `2n` pointer kadam, `n = 2 · 10^5` par lagbhag 6 · 10^5 kadam, jabki brute force ke 2 · 10^10 jode.

**Space complexity:** `low` aur `high` ke liye O(n).

Dilchasp observations:

- **Jode ka sawaal 2 prefix sawaal ban gaya.** "Kya baayen ek sasta din aur daayen ek mehenga din hai?" ka jawab prefix minimum aur suffix maximum dete hain.
- **Monotone helpers 2 pointers ko safe banaate hain.** Kacche bhaav upar-neeche jaate hain; `low` aur `high` sirf neeche, to pointers ko kabhi peeche nahi jaana padta.
- **Doori wale problems value ke laalach ko saza dete hain.** Jab lakshya "jitna ho sake door" ho, to sabse sasta din, sabse mehenga din aur kinaare ke din, sab galat chunaav ho sakte hain.
- **`i = j` ek muft neecheli seema deta hai.** Ye jawab ko kam se kam 0 karta hai aur "koi jawab nahi" wala case hata deta hai.
- **Yahi idea "`a[i] < a[j]` ke saath sabse bada `j - i`" hal karta hai.** Sirf sign badalta hai, aur tab `i = j` jodaa ab nahi ginta.

Humne kaise test kiya:

- Saare jodon wale brute force ne har chhota test check kiya.
- 2 kinaaron par barabar bhaav, aur sab-barabar lists, `≤` ki jagah `<` ko pakadti hain.
- Shuru me mehenge aur aakhir me saste bhaav wali lists, jinme sabse accha jodaa andar hai, "sirf kinaare" shortcut ko pakadti hain.
- Jin lists me sabse kam bhaav aakhir ke paas aata hai wo "sabse sasta din" shortcut ko pakadti hain.
- Strictly girti lists jawab 0 check karti hain, aur badhti lists `n - 1`.
- `n = 2 · 10^5` wali lists saare-jode wale hal se lagbhag 2 · 10^10 jode check karwaati hain.

Aam galtiyan:

- `<` use karna, taaki barabar bhaav allowed na hon.
- Poore me sabse saste din khareedna.
- Sirf din 1 ya din `n` chhoone wale jode aazmaana.
- `high` ko suffix maximum ki jagah prefix maximum (baayen se daayen) banana.
- Galat pointer chalaana: safalta par `j`, asafalta par `i`.
- `best` ko -1 se shuru karna ya `i = j` case bhool jaana.

Is chapter ke related problems: `cheapest-k-day-pass` (isi tarah ki din-list par fixed window), `balanced-attendance-prefix` (prefixes par ek akeli running value), aur `longest-mountain-stretch` (baayen se aur daayen se bani run lengths, wahi dono-taraf pattern).

Interview follow-ups:

- **Kya din bhi lauta sakte ho?** Haan: jab `(i, j)` par naya best record karo, to ye bhi dhoondho ki `low[i]` aur `high[j]` kahan se aaye (banate waqt minimum aur maximum ka index store karo), kyunki asli jodaa `(i, j)` se chauda ho sakta hai.
- **Agar niyam munaafa ho, `a[i] < a[j]`?** `low[i] < high[j]` use karo, `best = 0` se shuru karo jiska matlab "koi munaafe wala jodaa nahi", aur dhyaan rakho ki `i = j` ab nahi ginta.
- **Kya 2 helper arrays ke bina kar sakte ho?** Ek version baayen se "naye lows" ki list rakhta hai aur candidates ke stack ke saath daayen se scan karta hai; ye monotonic stack idea hai, jo course me aage aata hai.
- **Agar bhaav din-ba-din aayein aur har din ke baad jawab dena ho?** Naye din `j` ke liye tumhe `a[i] ≤ a[j]` wala sabse pehla `i` chahiye. "Naye lows" ek girti list banaate hain, to us par binary search har din O(log n) me jawab deta hai.
- **Agar intezaar zyada se zyada `D` din ka ho?** Tab sabse door wala jodaa lakshya nahi; tum length `D` ki sliding window ke andar sabse accha jodaa dhoondhoge.

**Revision card:** `low[i]` = prefix minimum, `high[j]` = suffix maximum, dono non-increasing; `i = j = 0`; agar `low[i] <= high[j]` to `j - i` record karo aur `j` chalao, warna `i` chalao; jawab 0 se shuru; O(n); jaal: `<`, sabse sasta din, sirf kinaare, O(n^2) jode.

**Jab jodaa door hona chahiye aur "baayen chhota, daayen bada" ho, to har taraf se sabse acchi value saath le chalo, aur 2 pointers ko ek hi disha me chalne do.**
