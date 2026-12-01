## Samasya

**`n` bulbs ki light string `s` di hai, har bulb `R`, `G` ya `B`. Un tukdon (lagaataar bulbs `i` se `j` tak) ki ginti karo jinme teeno rangon me se har ek ka kam se kam 1 bulb ho, yaani saare 3 rang.**

```
Input:
6
RGRBGB

Output:
8
```

Bulb 1, 2 ya 3 par khatam hone wala koi tukda achha nahi ho sakta, kyunki pehla neela bulb bulb 4 hai. Bulb 4 par khatam: `RGRB` aur `GRB`. Bulb 5 par khatam: `RGRBG`, `GRBG` aur `RBG`. Bulb 6 par khatam: `RGRBGB`, `GRBGB` aur `RBGB` (par `BGB` nahi, usme laal nahi). Yaani `2 + 3 + 3 = 8`.

## Samasya samjho

Turant code par mat koodo. Is problem me window likhna aasaan hai aur 1 se galat karna bhi aasaan, isliye ye bilkul theek jaanna faayde ka hai ki hum kya ginte hain.

Statement ko uske hisson me todo:

- **String** `n` bulbs ki ek row hai, har ek laal, hara ya neela. Order maayne rakhta hai: tukda bulbs ka **lagaataar** run hai.
- **Tukda** apne pehle bulb `i` aur aakhri bulb `j` se tay hota hai, `i ≤ j` ke saath. Kul `n · (n + 1) / 2` tukde hain.
- **Tukda achha hai** jab usme har rang ka **kam se kam 1** bulb ho. Kisi rang ke zyada bulbs chalenge: `RGRB` achha hai, aur `RRRGGB` bhi.
- **Hum tukde ginte hain**, rang nahi aur alag strings nahi. 2 alag jagah par `RGB` 2 tukde hain.

> **Note:** Interview me poochho "kya tukde me har rang ka exactly 1 bulb chahiye, ya kam se kam 1?". Yahan kam se kam 1 hai. "Exactly 1" ke saath problem poori badal jaati hai, aur method bhi.

Program ka dhaancha:

```
read n and s -> count the pieces with all 3 colours -> print 1 number
```

### Input ke sawaal

- String kitni lambi hai? **1 se 5 · 10^5 bulbs.**
- Kaunse letters? **Sirf `R`, `G` aur `B`.** Na spaces, na lowercase.
- Kya poori string me koi rang gayab ho sakta hai? **Haan.** Tab jawab 0 hai.
- Kya `n` 3 se kam ho sakta hai? **Haan.** 1 ya 2 bulbs ka tukda kabhi 3 rang nahi rakh sakta, to jawab 0 hai.

### Output ke sawaal

- Kya print karna hai? **1 number, achhe tukdon ki ginti.**
- Kya ye 0 ho sakti hai? **Haan,** jaise Sample 2 me.
- Ye kitni badi ho sakti hai? Zyada se zyada tukdon ki ginti, `n · (n + 1) / 2`. `5 · 10^5` bulbs ki string `RGBRGB...` ke liye 3 ya zyada bulbs ka har tukda achha hai: `499998 · 499999 / 2 = 124999250001`, lagbhag `1.25 · 10^11`. `int` `2,147,483,647` tak rakhta hai, isliye **ginti ko 64 bits chahiye:** C++ me `long long`, Java me `long`.

Input padhna khud chhota hai: 1 number aur 1 word. C++ me `cin >> n >> s` word ko `string` me padhta hai. Java me `in.next()` `5 · 10^5` letters ki `String` deta hai; `s.charAt(i)` 1 bulb padhta hai.

**Saare tukdon ki tasveer.** Ek table banao jisme har pehle bulb ki 1 row ho aur har aakhri bulb ka 1 column; sirf pehla ≤ aakhri wale cells tukde hain. Achhe cells mark karo. Sample 1 me row 1 ke achhe cells columns 4, 5, 6 hain, row 2 ke bhi 4, 5, 6, row 3 me bhi 4, 5, 6, row 4 me koi nahi (bulb 4 se aage koi laal nahi), aur rows 5 aur 6 me koi nahi. Mark kiye cells top right kone me ek seedhi banaate hain. Har column ke achhe cells top row se shuru hokar kisi row tak neeche jaate hain; wahi row window dhoondhti hai. Achhe cells ko column dar column ginna theek "har aakhri bulb ke liye achhe pehle bulbs ki ginti jodo" hai.

Ab pata hai kya ginna hai. Chalo dhoondhte hain kaise.

## Hal tak pahuncho

Chalo kuch examples haath se karte hain.

**Example 1:** Sample 1, `s = RGRBGB` → `8`.

**Kyun ye example?** Isme achhe tukdon ke andar repeat rang hain, pehla neela bulb der se aata hai (to pehle 3 bulbs kuch nahi jodte), aur ant me `BGB` tukda hai jo kaafi lamba hai par laal nahi rakhta. Ye itna chhota hai ki har tukda list ho sake.

**Example 2:** `s = RGGR` → `0`.

**Kyun ye example?** Koi neela bulb hai hi nahi. Jawab 0 hai, aur program ko kisi tukde ko sirf lamba hone ki wajah se nahi ginna chahiye.

**Example 3:** `s = BRG` → `1`.

**Kyun ye example?** Sabse chhota possible achha tukda, har rang ka 1 bulb wale 3 bulbs, aur wo poori string hai. Jo tukda ek bulb chhodta hai wo ek rang kho deta hai.

**Example 4:** `s = RRRGGB` → `3`.

**Kyun ye example?** Neela bulb aakhri hai, to har achha tukda bulb 6 par khatam hota hai. Wo bulb 1, 2 ya 3 par shuru ho sakta hai (koi bhi laal bulb pehle laal ka kaam karta hai), par bulb 4 par nahi, kyunki tab koi laal nahi. To achhe pehle bulbs **aage** ka ek block hain: 1, 2, 3.

Chalo bulb 1 se shuru karte hain aur Example 1 haath se ginte hain. Tukde ka **aakhri** bulb fix karo aur har pehla bulb dekho, left se:

- Aakhri bulb 1, 2 ya 3: ab tak ke bulbs `R G R` hain, koi neela nahi. Har ek me **0 tukde**.
- Aakhri bulb 4 (`B`): pehla bulb 1: `RGRB` achha. Pehla bulb 2: `GRB` achha. Pehla bulb 3: `RB` me hara nahi. Pehla bulb 4: `B`. **2 tukde.**
- Aakhri bulb 5 (`G`): `RGRBG` achha, `GRBG` achha, `RBG` achha, `BG` me laal nahi, `G`. **3 tukde.**
- Aakhri bulb 6 (`B`): `RGRBGB`, `GRBGB`, `RBGB` achhe; `BGB` me laal nahi; `GB`, `B`. **3 tukde.**

Total: `0 + 0 + 0 + 2 + 3 + 3 = 8`. Mil gaya.

1 aakhri bulb ka pattern dekho: achha, achha, achha, phir bura, bura, bura. Observations:

- **Same aakhri bulb wala lamba tukda kabhi bura nahi hota.** Left par bulbs jodne se sirf rang jud sakte hain. To agar bulb `i` se shuru hone wala tukda achha hai, to `i` se pehle shuru hone wala har tukda (same bulb par khatam) bhi achha hai.
- **To achhe pehle bulbs aage ka ek block banate hain: bulb 1 se kisi point tak.** Agar aakhri achha pehla bulb, bulb `x` hai, to is bulb par khatam hone wale theek `x` achhe tukde hain.
- **Jab aakhri bulb right jaata hai, wo point kabhi left nahi jaata.** Achhe tukde ke right me bulb jodne par wo achha rehta hai.
- **Ye "at most" windows ki ulti taraf hai.** Wahan achhi window ko shrink karne par wo achhi rehti thi, aur achhi pehli positions peeche, `right` ke paas, baithti thin. Yahan achhe tukde ko badhane par wo achha rehta hai, to achhi pehli positions aage baithti hain.

Lesson ki **shortest valid window** wali window yahan fit hai: `right` badhao, aur **jab tak window valid hai shrink karo**. Jab shrink rukta hai, window `s[left..right]` ne abhi abhi ek rang khoya hai. `left` se pehle ka har pehla bulb achha tukda deta hai, aur `left` se aage ka har pehla bulb bura. To **hum `left` jodte hain** (0 se positions use karte hue).

**Pehle ek galat raasta.** "At most" problems ka counting template `total += right - left + 1` hai, aur haath aadat se use likh deta hai:

```
for right:
    add s[right]
    while window has all 3: remove s[left], left++
    total += right - left + 1
```

Example 1 par ye `1 + 2 + 3 + 2 + 2 + 3 = 13` deta hai. **Lekin ye galat jawab hai!** Jawab 8 hai. Shrink ke baad window me ek rang **nahi** hota, to `right - left + 1` `left` se `right` tak ke tukde ginta hai, jo theek **bure** tukde hain. Sach me `8 + 13 = 21`, 6 bulbs ki string ke saare tukdon ki ginti. **Seekh: `right - left + 1` likhne se pehle poochho ki achhe starts window ki kis taraf hain. Ye is par tika hai ki condition shrink karne par bachti hai ("at most") ya badhane par ("at least").**

**Ek doosra galat raasta, 1 se.** Window likhne ka ek aur tareeka use **achha** rakhta hai: `s[right]` jodne ke baad, agar saare 3 rang hain, to left se bulbs tabhi hatao jab left bulb ka rang window me aage phir aata ho. Tab `s[left..right]` `right` par khatam hone wala sabse chhota achha tukda hai, aur achhe pehle bulbs `0, 1, ..., left` hain. Yaani `left + 1`. Jo program yahan `left` jodta hai wo har aise `right` par 1 kho deta hai. Example 1 par wo `1 + 2 + 2 = 5` print karta hai. **Seekh: jab window achhi rakhi jaaye, ginti `left + 1` hai; jab shrink 1 kadam aage jaaye aur window buri ho, ginti `left` hai. Pehle tay karo ki tumhare paas kaunsi window hai, phir gino.**

**Recap.** (1) Fix aakhri bulb ke liye achhe pehle bulbs aage ka ek block hain. (2) Jo window tab tak shrink hoti hai jab tak usme saare 3 rang hain, wo us block ke theek baad, `left` par rukti hai. (3) To har aakhri bulb `left` jodta hai, aur poori ginti 1 pass hai.

### Brute force

Seedha tareeka: har pehle bulb se right chalo jab tak saare 3 rang na dikh jaayein. Agar ye bulb `r` par hota hai, to `r`, `r + 1`, ..., `n - 1` par khatam hone wale saare tukde achhe hain: `n - r` tukde.

```
ans = 0
for l = 0 .. n - 1:
    seen = no colours
    for r = l .. n - 1:
        add s[r] to seen
        if seen has all 3:
            ans += n - r
            stop this l
print ans
```

Ye sahi hai: ye `l` se pehla achha tukda dhoondhta hai, aur `l` se har lamba tukda bhi achha hai.

Ye kitna dheema hai? Agar 1 rang sirf ant ke paas dikhe, jaise ek lambi `RGRGRG...` jisme aakhri 10 bulbs me 1 `B` ho, to har walk lagbhag ant tak jaati hai. `n = 5 · 10^5` ke liye ye lagbhag `n^2 / 2 = 1.25 · 10^11` steps hain. Hamara C++ version 1 second ki limit ke saamne 10 second se zyada chalta hai. Chhote tests ke liye ye theek hai.

Barbaadi kahan hai? Walk `l + 1` walk `l` ka lagbhag sab dohraati hai. `l + 1` ka pehla achha aakhri bulb sirf `l` wale par ya uske baad ho sakta hai, to hume kabhi peeche dekhne ki zaroorat nahi.

### Optimal

Saare aakhri bulbs ke liye milkar 1 window use karo.

```
cnt[R] = cnt[G] = cnt[B] = 0, left = 0, ans = 0
for right = 0 .. n - 1:
    cnt[s[right]] += 1
    while cnt[R] > 0 and cnt[G] > 0 and cnt[B] > 0:
        cnt[s[left]] -= 1
        left += 1
    ans += left
print ans
```

Chalo Example 1 chalaate hain, positions 0 se:

| right | s[right] | shrink ke baad window | left | jode | ans |
|---|---|---|---|---|---|
| 0 | R | `R` | 0 | 0 | 0 |
| 1 | G | `RG` | 0 | 0 | 0 |
| 2 | R | `RGR` | 0 | 0 | 0 |
| 3 | B | `RB` | 2 | 2 | 2 |
| 4 | G | `BG` | 3 | 3 | 5 |
| 5 | B | `BGB` | 3 | 3 | 8 |

`right = 3` par window `RGRB` me saare 3 rang hain. `R` (bulb 0) hatao: `GRB` me abhi bhi saare 3. `G` (bulb 1) hatao: `RB` me hara nahi, ruko. `left = 2`, aur 2 achhe tukde wo hain jo bulbs 0 aur 1 se shuru hote hain. `right = 5` par window `BGB` me laal nahi, to loop nahi chalta, aur wahi 3 pehle bulbs (0, 1, 2) abhi bhi chalte hain: wo bulb 2 ke laal tak pahunchte hain.

Example 4, `RRRGGB`: `right = 5` tak kuch achha nahi. Tab window `RRRGGB` 3 laal paar karke shrink hoti hai: `RRGGB`, `RGGB` abhi bhi achhe hain, `GGB` nahi. `left = 3`, aur ye 3 jodta hai. Total 3.

Example 3, `BRG`: `right = 2` par window `BRG` ek baar shrink hokar `RG` banti hai, `left = 1`, 1 jodti hai. Total 1.

Example 2, `RGGR`, chalaane me chhota hai par faayde ka: window me kabhi neela nahi aata, to `while` kabhi nahi chalta, `left` 0 rehta hai, aur har step 0 jodta hai. Jawab 0 gayab rang ke kisi special case ke bina aata hai, aur `n < 3` ke special case ke bina bhi.

> **Note:** `while` **teeno** counts check karta hai, saare 3. Sirf abhi gaye rang ko check karna, ya `while` ki jagah `if`, shrink ko jaldi rok deta hai. Example 4 me window ko rang khone se pehle lagaataar 3 laal hataane padte hain.

**Ye tez kyun hai?** `right` `n` baar chalta hai. `left` sirf aage chalta hai, aur kabhi `right + 1` paar nahi karta, kyunki saare 3 rangon wali window kabhi khaali nahi hoti. To `while` kul milakar zyada se zyada `n` baar chalta hai. Har step `O(1)` hai: 1 array update aur 3 comparisons. Poora kaam `O(n)` hai, `n = 5 · 10^5` ke liye lagbhag `10^6` seedhe steps, aur isse sirf 3 counters chahiye, `O(1)` extra space.

**Ye sahi kyun hai?** `right` par shrink ke baad window `s[left..right]` me ek rang nahi hai (ya `left = 0` aur kabhi kuch achha nahi tha). Shrink ke aakhri kadam se pehle `s[left - 1..right]` me saare 3 the. To pehle bulbs `0..left - 1` achhe tukde dete hain, aur pehle bulbs `left..right` bure: same ant wale bure tukde se chhota bhi bura hai. To `right` par theek `left` achhe tukde khatam hote hain. Har tukda ek baar, apne aakhri bulb par, gina jaata hai. Aur `left` ko kabhi peeche nahi jaana padta: `left` se pehle ka har start purane `right` ke liye achha tukda deta tha, to naye `right` ke liye bhi deta hai, kyunki naye tukde me right par sirf 1 bulb zyada hai.

**C++.**

```cpp
int cnt[128] = {0};
int left = 0;
long long ans = 0;
for (int right = 0; right < n; right++) {
    cnt[(int)s[right]]++;
    while (cnt['R'] > 0 && cnt['G'] > 0 && cnt['B'] > 0) {
        cnt[(int)s[left]]--;
        left++;
    }
    ans += left;
}
```

Letter se index hone wala 128 counters ka seedha array hi kaafi hai: `cnt['R']` window me laal bulbs ki ginti hai. 3 letters ke liye map ki zaroorat nahi, aur array me dekhna kuch kharch nahi karta.

**Java.**

```java
int[] cnt = new int[128];
int left = 0;
long ans = 0;
for (int right = 0; right < n; right++) {
    cnt[s.charAt(right)]++;
    while (cnt['R'] > 0 && cnt['G'] > 0 && cnt['B'] > 0) {
        cnt[s.charAt(left)]--;
        left++;
    }
    ans += left;
}
```

Jaise lesson kehta hai, `int[128]` `HashMap<Character, Integer>` se behtar hai: na boxing, na hashing, aur `char` pehle se valid index hai. `ans` `long` hai.

**Ek aur tareeka: bure tukde gino aur ghatao.** Tukda bura hai jab usme zyada se zyada 2 alag rang hon. Ye `exact-k-distinct-subarrays` wala `atMost(2)` count hai, aur sach me ye theek wahi `13` hai jo galat template ne print kiya. To `answer = n · (n + 1) / 2 - atMost(2)`: `21 - 13 = 8`. Dono tareeke `O(n)` hain. Seedhi window chhoti hai, par complement dikhata hai ki 2 tarah ki windows kaise judi hain: "kam se kam saare 3" = "saare" minus "at most 2".

**Teesra tareeka, pehle bulb se.** `left` ko aage chalao aur har `left` ke liye pehla `right` dhoondho jahan window me saare 3 rang hon; `n - right` jodo. 2 pointers ke saath ye bhi `O(n)` hai. Ye barbaadi hata kar brute force hai: `right` kabhi peeche nahi jaata.

**Complexity ke dabbe.** Brute force `O(n^2)` hai. Sorting order tod degi, to madad nahi kar sakti. Har rang ke prefix counts ke saath har pehle bulb ke liye pehle achhe aakhri bulb par binary search `O(n log n)` deta hai. Window `O(n)` deti hai, aur isse behtar nahi ho sakta, kyunki har bulb padhna hi padega.

## Code likho

Pehle sanity checks:

- Kya `while` ko saare 3 counts 0 se upar chahiye?
- Kya shrink `while` hai, `if` nahi?
- Kya shrink ke baad (window buri) `ans += left` hai, `right - left + 1` nahi aur `left + 1` nahi?
- Kya `ans` 64-bit hai?
- Kya string 1 word ki tarah padhi gayi, aur kya `n` uski length hai?

**Input size ke baare me.** `5 · 10^5` letters lagbhag 500 KB hain. C++ me `ios::sync_with_stdio(false)` ke saath `cin >> s` ise tezi se padhta hai. Java me `In` class line ko `BufferedReader` se padhti hai aur `StringTokenizer` ko deti hai; `5 · 10^5` characters ka 1 token koi problem nahi. Python me `sys.stdin.buffer.read().split()` number aur word deta hai.

**C ke baare me.** C me `string` type nahi hai, to program word ko `scanf("%s", s)` se `n + 2` bytes ke buffer me padhta hai: `n` letters, band karne wala `'\0'`, aur 1 byte extra. Theek `n` bytes ka buffer `scanf` ko `'\0'` uske ant ke paar likhne deta, jo undefined behaviour hai, jo 1 machine par har test paas kar sakta hai aur doosri par crash.

**Overflow kaisa dikhta hai.** `5 · 10^5` bulbs ki string `RGBRGB...` ke liye jawab `124999250001` hai. `int` ginti wala Java program `445198417` print karta hai: ek positive number jo bharosemand lagta hai, jisse ye bug aankh se pakadna mushkil hai. Lambi string `int` todne ke liye kaafi hai, isliye ginti shuru se `long` hai.

**Ise brute force ke saath test karo.** 10 letters tak ki random strings par ek chhota loop dono off-by-one versions turant pakad leta hai, kyunki lagbhag har random string me koi achha tukda hota hai. Ye sirf 1 rang check karne wala shrink bhi pakadta hai. `int` overflow ye nahi pakad sakta; wo bade tests karte hain.

[[code-tabs]]

C++, Java, C aur JavaScript programs counts letter ke hisaab se rakhte hain; Python program `R`, `G` aur `B` keys wali chhoti dictionary use karta hai. Saare 5 shrink ke baad `left` jodte hain. JavaScript ke numbers lagbhag `9 · 10^15` tak poore numbers theek rakhte hain, hamari sabse badi ginti lagbhag `1.25 · 10^11` se upar.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Dekho kaise `left` 0 par rukta hai jab tak rang adhoore hain, phir pehla neela bulb aate hi kood jaata hai.

[[visual:all-three-colours-dry-run]]

Window 0, 0, 0, 2, 3, 3 jodti hai, aur 8 print hota hai.

**Time complexity:** `O(n)`. `right` `n` baar chalta hai aur `left` zyada se zyada `n` baar, har kadam `O(1)` kaam ke saath. `n = 5 · 10^5` ke liye ye lagbhag `10^6` steps hain, jabki brute force ke lagbhag `1.25 · 10^11`.

**Space complexity:** string ke alawa `O(1)`: 3 counters (ya 128 ka array), `left` aur `ans`.

Dilchasp observations:

- **"At least" conditions achhe starts ko aage rakhti hain.** Tab har right end ki ginti `left` hai, window se pehle ke starts ki ginti.
- **"At most" conditions achhe starts ko peeche rakhti hain.** Tab ginti `right - left + 1` hai. In 2 ko milaana ulta set ginta hai, jaise pehle galat raaste ne dikhaya.
- **Achhe aur bure tukde milkar saare tukde hain.** Sample 1 me `8 + 13 = 21`. Complement jawab check karne ka doosra, alag tareeka deta hai.
- **Saare 3 rangon wali window kabhi khaali nahi hoti,** to `while` ke andar `left` kabhi `right` paar nahi karta.
- **`left` chhalaang me chalta hai.** Sample 1 me wo 3 bulbs tak 0 par rukta hai aur phir ek saath 2 par kood jaata hai. Poori string par wo zyada se zyada `n` baar chalta hai, to ek lambi chhalaang kai chhoti chhalaangon se zyada kharch nahi karti.
- **Ginti `n` me quadratic hai.** `RGB` dohraane wali string lagbhag har tukde ko achha banati hai: `5 · 10^5` bulbs ke liye lagbhag `1.25 · 10^11`.

Humne kaise test kiya:

- Brute force ne har chhota test check kiya: random strings, kam aane wale rang, lambe runs, sirf 2 rangon wali strings, aur shuru ya ant ke paas ek akela neela bulb.
- Sirf 1 ya 2 rangon wali strings jawab 0 check karti hain.
- Samples 1 aur 3 `right - left + 1` aur `left` vs `left + 1` wali chook pakadte hain.
- 1 rang ke lambe runs (jaise `RRRGGB` aur `BBBRRRGG`) `while` ki jagah `if` wala shrink pakadte hain.
- String `RGBRGB...` aur shuru ke paas 1 neele bulb wali string, dono `5 · 10^5` bulbs ki, jawab ko `2^31 - 1` ke paar le jaati hain aur `int` ginti pakadti hain.
- Aisi strings jahan 1 rang sirf ant ke paas aata hai, ya jahan pehle saare laal, phir saare hare, phir saare neele aate hain, brute force ki har walk ko lamba banati hain aur `O(n^2)` hal pakadti hain.

Aam galtiyan:

- `right - left + 1` jodna, jo rang khone wale tukde ginta hai.
- Window achhi rakhne par `left` jodna (`left + 1` hona chahiye), ya shrink 1 kadam aage jaane par `left + 1` jodna (`left` hona chahiye).
- Shrink ke liye `if` use karna.
- `while` me sirf 1 ya 2 counts check karna.
- Statement ke 1-based bulb numbers ko code ki 0-based positions se milaana, jaise `left` ko 1 se shuru karna, jo har ginti ko 1 se khiska deta hai aur phir bhi un samples ko paas karta hai jinme koi achha tukda nahi.
- Ginti `int` me rakhna.

Is chapter ki related problems: `min-window-all-letters` (wahi "valid rehne tak shrink" window, par wo ginne ki jagah sabse chhoti window batati hai), `shortest-with-all-kinds` (har tarah ki value rakhne wala sabse chhota stretch) aur `exact-k-distinct-subarrays` (usi sikke ki "at most" wali taraf, jiska `atMost(2)` yahan bure tukdon ki ginti hai).

Interview follow-ups:

- **Agar 3 ki jagah `m` rang hon?** `have` counter rakho, un rangon ka jinka count 0 se upar hai. Jab count 0 se 1 ho use badhao, jab 1 se 0 ho ghatao, aur jab tak `have == m` shrink karo. Phir bhi `O(n)`.
- **Agar har tukde me har rang ke kam se kam 2 bulbs chahiye?** Wahi window: jab tak har count kam se kam 2 hai shrink karo. Condition badhane par ab bhi bachti hai, to achhe starts ab bhi aage hain.
- **Agar har tukde me har rang ka exactly 1 bulb chahiye?** Tab achhe tukde me exactly 3 bulbs hain, har rang ka 1, to problem fixed window ban jaati hai: lagaataar 3 bulbs ke har `n - 2` run ko check karo. Condition na badhane par bachti hai na shrink karne par, isiliye variable window yahan nahi lagti.
- **Agar ginti ki jagah sabse chhota achha tukda chahiye?** Har shrink par `right - left + 2` (aakhri drop se pehle ki aakhri achhi window ki length) track karo, aur minimum lo.
- **Agar Sonal ko string ke har pehle hisse, bulbs 1 se `j`, ki ginti har `j` ke liye chahiye?** Step `right = j - 1` ke baad ka running `ans` theek wahi hai: bulbs 1 se `j` ke andar ka har tukda `j` tak ke kisi bulb par khatam hota hai. To har step ke baad `ans` print karo, kul phir bhi `O(n)`.
- **Agar string ek loop ho?** Use double karo aur wahi window chalao. Har `right` ke liye achhe starts ab bhi `left` se pehle wale hain, par tukda zyada se zyada `n` bulbs lamba ho sakta hai aur pehli copy me shuru hona chahiye, to `left` ki jagah `max(0, right - n + 1)` se `min(left, n) - 1` tak ke starts ki ginti jodo.

**Revision card:** `right` badhao, jab tak saare 3 rang hain `left` shrink karo, phir `ans += left`; `O(n)` time, `O(1)` space; 64-bit ginti; yahan kabhi `right - left + 1` nahi.

**Poochho ki achhe starts window ki kis taraf hain: jab badhane par tukda achha rehta hai, to achhe starts wo hain jinhe window peeche chhod chuki hai.**
