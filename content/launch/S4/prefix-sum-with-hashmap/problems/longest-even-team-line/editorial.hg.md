## Samasya

**`n` students ki ek line `s` di hai, har ek `B` (ladka) ya `G` (ladki). Ek doosre ke saath khade students ka sabse lamba group dhoondho jisme jitne ladke utni ladkiyan hon. Uski length aur pehli position (1-based) print karo; tie par sabse chhoti pehli position. Agar aisa koi group nahi, to `0 0` print karo.**

```
Input:
9
BBGBBBGGG

Output:
8 2
```

Position 2 se 9 `BGBBBGGG` hain: 4 ladke aur 4 ladkiyan. Poori line me 5 ladke aur 4 ladkiyan hain, to wo even nahi. 8 ka koi aur group even nahi, aur koi group isse lamba nahi, to hum length 8 aur pehli position 2 print karte hain.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki teacher kya chahte hain aur har case me output kaisa dikhta hai.

**Group** line me lagaatar students ka block hai, position `l` se `r` tak jahan `l ≤ r`. Wo **even** hai jab usme jitne `B` utne `G` hon. Hume **sabse lamba** even group chahiye, aur hum 2 numbers print karte hain: uski length `r - l + 1` aur uski pehli position `l`.

Wo details jo output tay karti hain:

- **Even group ki length hamesha even hoti hai.** `b` ladke aur `b` ladkiyan `2b` students banate hain. To akela student kabhi even group nahi.
- **Tie sabse chhoti pehli position ko jaata hai.** Kai even groups ki length sabse lambi ho sakti hai. Jo pehle shuru hota hai wo jeet ta hai.
- **Positions 1-based hain.** Line ka aage wala student position 1 hai. Code ke andar hamare arrays 0-based hain, to print karte waqt badalna padega.
- **Koi even group nahi matlab `0 0`.** Ye tab hota hai jab sab ladke hain, sab ladkiyan hain, ya `n = 1`.

Hal ka dhaancha, hal jaanne se pehle:

```
read s -> look at every even group -> keep the longest (earliest on ties) -> print length and start, or 0 0
```

> **Note:** "Jitne X utne Y" ek chhupa hua sum hai. X ko +1 aur Y ko -1 gino, aur "barabar ginti" ban jaati hai "sum 0 hai". Poora chapter aisi conditions ko fixed target wale sum me badalne par bana hai.

### Input ke baare me sawaal

- Kitne students? **1 se 2 · 10^5 tak.**
- Kaunse letters? **Sirf `B` aur `G`.** Line me koi space nahi, to wo 1 token ki tarah padhi jaati hai.
- Kya `n` diya hai? **Haan, pehli line par,** aur line me theek `n` letters hain.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Nahi.** Tab `0 0` print karo.
- Kya jawab poori line ho sakti hai? **Haan,** jab line me theek utne ladke hon jitni ladkiyan. Tab hum `n 1` print karte hain.
- Kya kai output sahi ho sakte hain? **Nahi.** Tie ka niyam pehli position tay karta hai.
- Kya 64-bit numbers chahiye? **Nahi.** Lengths aur positions zyada se zyada 2 · 10^5 hain, aur balance (ladke minus ladkiyan) `-n` aur `n` ke beech hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `BBGBBBGGG` → `8 2`.

**Kyun ye example?** Sabse accha group aage se shuru nahi hota, aur lagbhag poori line hai. Use dhoondhne ke liye hume yaad rakhna hoga ki koi balance **pehli** baar kab aaya, aakhri baar nahi.

**Example 2:** `BBBB` → `0 0`.

**Kyun ye example?** Koi ladki nahi, to koi even group nahi. "Kuch nahi" ka output `0 0` hai, aur program ko koi banaya hua group print nahi karna chahiye.

**Example 3:** `BGGBBB` → `4 1`.

**Kyun ye example?** 2 even groups length 4 par tie karte hain: position 1 se 4 (`BGGB`) aur position 2 se 5 (`GGBB`). Niyam position 1 chunta hai. Jo program baad wale tie ko best badalne deta hai, wo `4 2` print karta hai.

Chalo Example 1 par index 0 se shuru karke even groups haath se dhoondhte hain, pehli position ke hisaab se:

- Position 1 (`B`) se: `B`, `BB`, `BBG`, `BBGB`, ... Ladke aage rehte hain: pehle 3 students ke baad 2 ladke aur 1 ladki hain, aur farak aakhir ki ladkiyon tak badhta hi hai. Poori line me 5 ladke aur 4 ladkiyan hain. Position 1 se koi even group shuru nahi hota.
- Position 2 (`B`) se: `BG` even hai (length 2). `BGBB`, `BGBBB`: nahi. `BGBBBG`: 4 ladke, 2 ladkiyan, nahi. `BGBBBGG`: 4 aur 3, nahi. `BGBBBGGG`: 4 aur 4, even! Length 8.
- Position 3 (`G`) se: `GB` even hai (length 2). `GBBBGG`: 3 aur 3, even, length 6.

Hamare paas position 2 se length 8 pehle se hai, aur sirf 9 ka group ise hara sakta hai, jo poori line hai, aur wo even nahi. To jawab `8 2` hai. Haath se, 9 students ke liye bhi isme kaafi ginti lagi.

Observations:

- **Lagbhag `n^2 / 2` groups hain.** 2 · 10^5 students ke liye ye 2 · 10^10 hain. Ek ek karke ginne ke liye bahut zyada.
- **Letters ko numbers me badlo.** Ladka +1, ladki -1. Group theek tab even hai jab uske numbers ka jod 0 ho.
- **Running totals use karo.** Position `i` ke baad ka balance position 1 se `i` tak ke ladke minus ladkiyan hai, aur position 1 se pehle balance 0 hai. Tab group `l..r` theek tab even hai jab `r` ke baad ka balance `l` se pehle ke balance ke barabar ho.
- **Fixed end ke liye sabse lamba group us balance ke pehli baar aane ke theek baad shuru hota hai.** Jitni jaldi shuruaat, utna lamba group.

### Brute force

Seedha tareeka har pehli position aazmata hai aur end ko daayen chalata hai.

```
best = 0, start = 0
for l = 1 to n:
    b = 0
    for r = l to n:
        b = b + (1 if s[r] == 'B' else -1)
        if b == 0 and r - l + 1 > best: best = r - l + 1, start = l
print best, start
```

Ye saaf taur par sahi hai. Ye pehli positions ko badhte order me dekhta hai aur best ko sirf strictly lambe group par badalta hai, to tie par sabse chhota `l` rehta hai. Agar koi group even nahi, to `best` aur `start` 0 rehte hain aur ye `0 0` print karta hai, theek jaisa chahiye.

Ye kitna dheema hai? Ye `n (n + 1) / 2` groups check karta hai, `n = 2 · 10^5` ke liye lagbhag **2 · 10^10**. Har group par sirf ek jod aur ek comparison ke saath bhi, C++ ko 17 second ya zyada chahiye, jabki limit 1 second hai. Chhote tests par ye accha checker hai, aur yahi hamara `brute.py` hai.

Kya sliding window behtar kar sakti hai? Window ko "agar group bahut bada hai, to left end hilao" jaisa niyam chahiye. Yahan aisa koi niyam nahi. `BBGG` me group `BB` me "bahut zyada ladke" hain, phir bhi use `BBGG` tak badhane se wo even ho jaata hai. Aur ek even group badhte badhte even nahi rehta aur phir even ho jaata hai. Condition monotonic nahi, to window tay nahi kar sakti ki kab hile. **Barabar ginti running totals ka kaam hai, windows ka nahi.**

### Optimal

Chalo Example 1 ke balances likhte hain, jahan index -1 "pehle student se pehle" ke liye hai (ab se hum 0-based indexes use karte hain):

```
index:     -1   0   1   2   3   4   5   6   7   8
letter:         B   B   G   B   B   B   G   G   G
balance:    0   1   2   1   2   3   4   3   2   1
```

Barabar balances even groups dikhate hain. Balance 1 index 0, 2 aur 8 par aata hai: index 1 se 8 tak ka group even hai. Balance 2 index 1, 3 aur 7 par aata hai: index 2 se 7 tak ka group even hai. Balance 0 sirf index -1 par aata hai, to koi even group aage se shuru nahi hota.

Ek tasveer madad karti hai. Balance ko ek oonchai ki tarah socho jo har ladke par 1 kadam upar aur har ladki par 1 kadam neeche jaati hai. Even group is chaal ka wo hissa hai jo **same oonchai** par shuru aur khatam hota hai. Kisi oonchai par ek seedhi line kheencho: jahan bhi chaal us line ko chhooti hai, aise har 2 point ek even group gherte hain, aur sabse chaudi jodi us oonchai par sabse lamba even group hai. Jawab saari oonchaiyon par sabse chaudi jodi hai. Har oonchai ke liye sabse chaudi jodi uska sabse baayan aur sabse daayan point hai, aur hamara scan sabse baayan point pehle paata hai (wo store hota hai) aur sabse daayan point aakhir me milta hai (wo naapa jaata hai).

Har index `i` ke liye, `i` par khatam hone wala sabse lamba even group us **pehle** index `j` ke theek baad shuru hota hai jahan balance ki same value thi. Uski length `i - j` hai. Yahi poora algorithm hai:

1. Line par chalo, `B` ke liye `bal` ko +1 aur `G` ke liye -1 se update karo.
2. Agar `bal` pehle dekha ja chuka hai, pehli baar index `j` par, to `j + 1` se `i` tak ka group even hai, length `i - j` ke saath. Agar wo best se lamba hai, to use lo.
3. Agar `bal` naya hai, to `first[bal] = i` yaad rakho. Baad me ise kabhi overwrite mat karo.

Map **`first[0] = -1`** se shuru hota hai: khaali shuruaat ka balance 0 hai, to aage se shuru hone wala group index -1 se naapa jaata hai.

1-based positions me group kahan shuru hota hai? Wo 0-based index `j + 1` par shuru hota hai, jo position `j + 2` hai. To **`start = first[bal] + 2`**. Example 3 par check karo: position 1 se 4 index 3 par balance 0 ke saath khatam hote hain, jo pehli baar -1 par dikha. Start `= -1 + 2 = 1`. Sahi.

Chalo Example 1 chalaate hain:

- `i = 0`, `B`: `bal = 1`, naya. `first[1] = 0`.
- `i = 1`, `B`: `bal = 2`, naya. `first[2] = 1`.
- `i = 2`, `G`: `bal = 1`, pehli baar 0 par dikha. Length 2. Best `2`, start `0 + 2 = 2`.
- `i = 3`, `B`: `bal = 2`, pehli baar 1 par dikha. Length 2, lamba nahi.
- `i = 4`, `B`: `bal = 3`, naya. `first[3] = 4`.
- `i = 5`, `B`: `bal = 4`, naya. `first[4] = 5`.
- `i = 6`, `G`: `bal = 3`, pehli baar 4 par dikha. Length 2, lamba nahi.
- `i = 7`, `G`: `bal = 2`, pehli baar 1 par dikha. Length 6. Best `6`, start `1 + 2 = 3`.
- `i = 8`, `G`: `bal = 1`, pehli baar 0 par dikha. Length 8. Best `8`, start `0 + 2 = 2`.

Hum `8 2` print karte hain. Haath wale jawab jaisa hi.

Ab Example 3, `BGGBBB`, tie ka niyam kaam karte dekhne ke liye. Balances `1, 0, -1, 0, 1, 2` hain.

- `i = 0`: `bal = 1`, naya, `first[1] = 0`.
- `i = 1`: `bal = 0`, pehli baar -1 par dikha. Length 2, start `-1 + 2 = 1`. Best `2 1`.
- `i = 2`: `bal = -1`, naya, `first[-1] = 2`.
- `i = 3`: `bal = 0`, pehli baar -1 par dikha. Length 4, start 1. Best `4 1`.
- `i = 4`: `bal = 1`, pehli baar 0 par dikha. Length 4, start `0 + 2 = 2`. Sirf barabar, lamba nahi: best `4 1` hi rehta hai.
- `i = 5`: `bal = 2`, naya.

Hum `4 1` print karte hain. Position 2 se 5 wala group `GGBB` mila, naapa gaya, aur sahi taur par liya nahi gaya.

**Tie par sabse chhoti shuruaat kyun rehti hai?** Maano 2 even groups dono ki sabse lambi length `L` hai. Jo pehle shuru hota hai wo pehle khatam bhi hota hai, kyunki dono ki length same hai. Hamara loop ends ko baayen se daayen dekhta hai, to wo pehle wale group se pehle milta hai. Same length ka baad wala group **strictly** lamba nahi, to `>` ke saath wo best ko nahi badalta. Example 3 me index 3 par khatam hone wala group (start 1) index 4 par khatam hone wale group (start 2) se pehle milta hai, aur doosra sirf tie karta hai. **Fixed** end ke liye pehla index sabse lamba group deta hai, to length `L` ka sabse pehli shuruaat wala group hi loop record karta hai.

**Ye sahi kyun hai?** Har even group `l..r` me `l` se pehle ka balance `r` ke baad ke balance ke barabar hai. Fixed end `r` ke liye, wahan khatam hone wala sabse lamba even group us balance wale pehle index ke theek baad shuru hota hai, jo `first` store karta hai, -1 par khaali shuruaat samet. Loop har end aazmata hai, sabse lamba rakhta hai, aur tie par sabse pehla rakhta hai. Agar koi balance kabhi repeat nahi hota, to `best` 0 aur `start` 0 rehte hain.

### Ek map jo bas ek array hai

Hamare map ki keys balances hain, aur balance hamesha `-n` aur `n` ke beech hai. Ye sirf `2n + 1` mumkin keys hain, sab chhote integers. To hash map ki jagah hum **size `2n + 1` ka array** use kar sakte hain aur balance `b` ko index `b + n` par store kar sakte hain. Ye wahi map hai, par bina kisi hashing ke, to tez hai aur kam memory leta hai.

Ek jaal hai. Hume ek value chahiye jiska matlab ho "ye balance kabhi nahi dikha". Natural choice -1 hai, **par yahan -1 ek asli index hai**: shuruaati entry `first[0] = -1` hai. Agar "kabhi nahi dikha" bhi -1 hota, to program dono me farak nahi kar paata. Isliye C++, Java aur C programs "kabhi nahi dikha" ke liye `INT_MIN` use karte hain, aur JavaScript program -2. Python dictionary rakhta hai, jisme ye dikkat nahi.

> **Note:** Jab array hash map ki jagah le, to "khaali" value dhyaan se chuno. Wo aisi value honi chahiye jo kabhi store na ho sake. Yahan -1 asli index hai, to "khaali" kuch aur hona chahiye.

Ab lalchaane wale galat mod.

Pehla hai har position par `first[bal] = i` likhna, "map ko taaza rakhna". Example 1 par `i = 2` par ye balance 1 ko index 2 par khiska deta hai, to `i = 8` par ye 0 ki jagah index 2 se naapta hai aur sirf length 6 paata hai. **Par ye galat jawab deta hai!** Ye `8 2` ki jagah `6 4` print karta hai. Edge test `BBGBBBGGB` par sahi jawab `6 3` hai, aur overwrite wala version `4 5` print karta hai. **Sabse lambe** group ke liye pehla index rakhne layak hai.

Doosra hai shuruaati entry bhoolna. `BGGB` par poori line even hai aur position 1 se shuru hoti hai. `first[0] = -1` ke bina aakhri index par balance 0 ka koi pichhla saathi nahi, aur program sirf end wala `GB` paata hai, length 2. Aage se shuru hone wale har group ko saathi ke roop me khaali shuruaat chahiye.

Teesra hai `>` ki jagah `>=`. Ye bekhatar lagta hai, kyunki length dono tarah same hai. Example 3 par ye `4 1` ki jagah `4 2` print karta hai. Jab problem me tie ka niyam ho, to comparison operator jawab ka hissa hai.

Chautha hai shuruaati position me off-by-one. Group index `j + 1` se chalta hai, to uski 1-based position `j + 2` hai. `j + 1` print karna 1 chhoti position deta hai, aur `j` print karna 2 chhoti. Shuruaati entry se check karo: `j = -1` ko position 1 print karna chahiye.

**C++: map ki jagah array, "kabhi nahi dikha" ke liye `INT_MIN`.**

```cpp
const int NONE = INT_MIN;
vector<int> first(2 * n + 1, NONE);
first[0 + n] = -1;
int bal = 0, best = 0, start = 0;
for (int i = 0; i < n; i++) {
    bal += (s[i] == 'B') ? 1 : -1;
    if (first[bal + n] != NONE) {
        int length = i - first[bal + n];
        if (length > best) {
            best = length;
            start = first[bal + n] + 2;
        }
    } else {
        first[bal + n] = i;
    }
}
cout << best << " " << start << "\n";
```

**Java: wahi `int[]` aur `Arrays.fill` ke saath.**

```java
final int NONE = Integer.MIN_VALUE;
int[] first = new int[2 * n + 1];
Arrays.fill(first, NONE);
first[0 + n] = -1;
int bal = 0, best = 0, start = 0;
for (int i = 0; i < n; i++) {
    bal += (s.charAt(i) == 'B') ? 1 : -1;
    if (first[bal + n] != NONE) {
        int length = i - first[bal + n];
        if (length > best) {
            best = length;
            start = first[bal + n] + 2;
        }
    } else {
        first[bal + n] = i;
    }
}
System.out.println(best + " " + start);
```

Java me naya `int[]` 0 se bhara hota hai, aur 0 bhi asli index hai, to `Arrays.fill` wali line zaroori hai, sajaawat nahi. `HashMap<Integer, Integer>` bhi limits me paas ho jaata; jab keys chhoti hon to array bas halka tool hai.

## Code likho

Plan tay hai. Pehle sanity checks:

- Kya `B` +1 aur `G` -1 hai (ya ulta, par lagaatar same)?
- Kya map balance 0 ko index -1 par rakh kar shuru hota hai?
- Kya balance sirf pehli baar aane par store hota hai?
- Kya start `first[bal] + 2` print hota hai?
- Kya best sirf strictly lambe group par badalta hai?
- Array ke saath, kya "kabhi nahi dikha" aisi value hai jo asli index nahi?
- Kya bina even group wali line `0 0` print karti hai?

[[code-tabs]]

Python dictionary use karta hai; C++, Java, C aur JavaScript offset `n` ke saath size `2n + 1` ka array use karte hain. Java aur Python line ko 1 token ki tarah padhte hain. Saare 5 programs best ko sirf `>` par badalte hain, to tie par sabse chhoti shuruaat rehti hai.

Submit karne se pehle 4 chhoti lines haath se aur program se aazmao. Ye kuch second me zyada tar bugs pakad leti hain:

- `B` ko `0 0` print karna chahiye (koi even group nahi, aur `n = 1` par crash nahi).
- `BG` ko `2 1` print karna chahiye (shuruaati entry aur `+ 2`).
- `BGB` ko `2 1` print karna chahiye (2 ke 2 groups tie karte hain, pehla jeet ta hai).
- `BBG` ko `2 2` print karna chahiye (group aage se shuru nahi hota).

Agar `BG` `2 0` print kare, to start 1 se galat hai. Agar `BGB` `2 2` print kare, to comparison `>=` hai. Agar `BG` `0 0` print kare, to shuruaati entry missing hai.

## Jaancho aur seekho

Chalo Example 1 par code chalaate hain aur pehle indexes ko apna kaam karte dekhte hain.

[[visual:even-group-dry-run]]

Balance 1 index 0 par aur balance 2 index 1 par store hota hai. Ye kai baar lautte hain, aur har wapsi un pehle indexes se naapi jaati hai: index 7 par khatam hone wale group ki length 6 hai, aur index 8 wale ki length 8, position 2 se shuru.

**Time complexity:** O(n). Har student 1 jod, 1 array read aur zyada se zyada 1 write karta hai. `n = 2 · 10^5` ke liye ye kuch laakh kadam hain, jabki brute force ke 2 · 10^10, jo hamare sabse bade tests par C++ me apni limit se 10 guna se kaafi zyada chalta hai.

**Space complexity:** `2n + 1` pehle indexes ke array ke liye O(n).

Dilchasp observations:

- **Barabar ginti zero sum hai.** +1 aur -1 "jitne ladke utni ladkiyan" ko "sum 0 hai" me badal dete hain.
- **Zero sum matlab barabar balances.** Even group 2 barabar running balances hai.
- **Sabse lamba matlab pehla.** Har balance ka pehla index rakho aur use kabhi overwrite mat karo.
- **Tie scan ke order se tay hote hain.** Ends baayen se daayen dekhe jaate hain, to `>` barabar lambe groups me se sabse pehla rakhta hai.
- **Chhoti keys ko hashing nahi chahiye.** `-n` aur `n` ke beech ka balance seedha array index ban sakta hai, par "kabhi nahi dikha" wala marker asli index nahi hona chahiye.
- **Dono print hue numbers maayne rakhte hain.** Sahi length ke saath galat start bhi galat jawab hai, to start ko utni hi dhyaan se check karna chahiye jitna length ko.

Humne ise kaise test kiya:

- Brute force ne, har group aazma kar, har chhota test check kiya.
- Wo lines jinka best group ek letter ke lambe daur ke baad der se shuru hota hai, aakhri index rakhne wale map ko pakadti hain.
- Wo lines jinka best group aage se shuru hota hai, missing shuruaati entry ko pakadti hain.
- Ladkon se alag kiye gaye 2 barabar lambe even groups wali lines tie par `>=` ko pakadti hain.
- Sirf ladkon ya sirf ladkiyon wali lines `0 0` check karti hain; baari baari wali line poori line wala jawab `n 1` check karti hai.
- 2 · 10^5 students ki lines brute force se lagbhag 2 · 10^10 kadam karwaati hain.

Tie wale tests par ek baat. Generator ladkon ka ek block banata hai, phir length `m` ka ek random even group, phir ladkon ka ek aur block, phir same length `m` ka doosra random even group, aur baaki ladkon se bharta hai. 2 groups ke aas paas ke ladke unhe jud kar lamba even group banne nahi dete, to sabse lambi length theek `m` hai aur kam se kam 2 baar aati hai. `>=` wala program tab doosre group ki shuruaat print karta hai, pehle se kaafi door. Doosre tests "wapas kheenchi gayi" chaal se aate hain, jahan ladke aage hon to agla student ladki hone ki zyada sambhavna hai, aur ulta. Wahan balance same oonchaiyon par hazaaron baar lautta hai, to kisi oonchai ki pehli aur aakhri visit bahut door hoti hain, aur aakhri index rakhne wala map kaafi galat hota hai. Sabse bade tests par C++ brute force ko hamari machine par lagbhag 17 second se 40 second se zyada tak lagte hain, apni 1 second ki limit ka kam se kam 17 guna.

Aam galtiyan:

- Kisi balance ka pehla index overwrite karna.
- `first[0] = -1` bhoolna.
- `>=` use karke tie par sabse baad ki shuruaat print karna.
- `first[bal] + 2` ki jagah `first[bal] + 1` (0-based start) print karna.
- Array map me "kabhi nahi dikha" ke liye -1 ya 0 use karna.
- Sliding window aazmana, jiske paas barabar ginti ke liye koi niyam nahi.

Is chapter ke related problems: `longest-zero-total-stretch` (numbers par wahi pehla-index idea), `equal-vowel-consonant-stretches` (wahi +1/-1 transform, par sabse lamba dhoondhne ki jagah har even tukda ginna), aur `longest-good-mood-stretch` (group me ek tarah ke **zyada** hone chahiye, barabar nahi).

Interview follow-ups:

- **Agar sabse lambe ki jagah even groups ki ginti chahiye?** Gino ki har balance kitni baar aaya, `{0: 1}` se shuru karo, aur har position par wo ginti jodo. Tab jawab ko 64 bits chahiye.
- **Agar relay ko ladkon se theek 1 zyada ladki chahiye?** Group ka sum -1 hona chahiye, to index `i` par `bal + 1` ka pehla index dhoondho.
- **Agar students 3 tarah ke hain aur saari 3 ginti barabar honi chahiye?** Hash map ki key ke roop me farakon ki jodi (ginti 1 minus ginti 2, ginti 2 minus ginti 3) use karo; array ab kaafi nahi.
- **Agar students ek ek karke line ke peeche judte hain, aur teacher har ek ke baad poochte hain?** Loop pehle se iska jawab deta hai: student `i` ke baad `best` aur `start` ab tak ke sabse lambe even group ko batate hain.
- **Agar teacher sabse chhota even group chahein?** Fixed end ke liye sabse chhota group balance ke **aakhri** index se aata hai, to overwrite karte raho. Par har sabse chhote even group ki length 2 hai, to padosiyon ka saada check hi iska jawab de deta hai.
- **Agar har student ki ek strength hai, aur relay ko ladkon ki kul strength ladkiyon ki kul strength ke barabar chahiye?** Strength `w` wale ladke ke liye `+w` aur ladki ke liye `-w` lo. Ab balance bada ho sakta hai, sabse badi strength ka `n` guna tak, to array fit nahi hota: 64-bit keys wale hash map par wapas jao. Baaki algorithm, pehla index aur shuruaati entry samet, wahi rehta hai.

**Revision card:** `B` +1, `G` -1; running balance; har balance ka pehla index, balance 0 ko -1 par rakh kar shuru; repeat hue balance par length `i - first[bal]`, start `first[bal] + 2`; sirf naye balances store karo; sirf `>` par badlo; `2n + 1` ka array map ban sakta hai; O(n).

**Barabar ginti zero sum ban jaati hai, zero sum 2 barabar balances, aur sabse lamba group sabse door ki jodi hai: yaad rakho har balance pehli baar kahan dikha, aur tie scan ke order ko tay karne do.**
