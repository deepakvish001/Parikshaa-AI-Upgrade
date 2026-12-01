## Samasya

**`n` chhote letters (motiyon ke rang) ki ek string `s` aur ek number `k` diya hai. Lagaatar letters ke us sabse lambe tukde ki lambai dhoondho jisme aane wala har letter kam se kam `k` baar aata hai. Agar aisa koi tukda nahi, to 0 print karo.**

```
Input:
8 2
aaabbcbb

Output:
5
```

Tukda `aaabb` (moti 1 se 5) me `a` 3 baar aur `b` 2 baar hai, to dono rang `k = 2` tak pahunchte hain. Har lamba tukda moti 6 wala `c` rakhta hai, aur `c` poori string me sirf ek baar aata hai, to uske saath koi tukda accha nahi ho sakta. Moti 7 aur 8 par tukda `bb` bhi accha hai, par chhota.

## Samasya samjho

Turant code par mat koodo. Ye problem chapter ke aakhir me ek wajah se hai: ye "longest window" wala sawaal hai, par lesson ka seedha template isme galat jawab deta hai, aur iska ilaaj ek naya aur bahut kaam ka idea hai. Pehle pakka karte hain ki hum shart bilkul sahi padh rahe hain.

- **Tukda lagaatar moti hai.** Moti 2 se 6 ek tukda banate hain. Akele moti 2 aur 6 nahi.
- **Tukde me kam se kam 1 moti hai.** Khaali tukda kabhi nahi ginta.
- **"Aane wala har letter" sabse zaroori hissa hai.** Jo letter tukde me nahi hai use `k` baar aane ki zaroorat nahi; wo bilkul maayne nahi rakhta. To `k = 2` ke saath `aaabb` accha hai, jabki `c` se `z` gaayab hain.
- **"Kam se kam `k`" me theek `k` bhi shaamil hai.** Sample 1 me `aaabb` me `b` theek 2 baar hai, jo theek hai.
- **Jawab ek lambai hai.** 1 aur `n` ke beech, ya 0 jab koi tukda accha nahi.

> **Note:** Interview me sabse pehle shart ko ek chhote example ke saath dobara bolo: "to `k = 2` ke liye `aab` accha nahi kyunki `b` ek baar hai, par `aa` accha hai?" Phrase "har character kam se kam k baar aata hai" ko galti se "koi character k baar aata hai" ya "alphabet ka har letter k baar aata hai" padhna aasaan hai. Har galat padhaai ek alag problem deti hai, aur galat problem ka pakka jawab.

Hal ka dhaancha, hal jaane se pehle:

```
read n, k and s -> find the longest piece where every present letter has count >= k -> print its length or 0
```

### Input ke sawaal

- String kitni lambi hai? **1 se 10^5 tak.** To O(n^2) ends ke lagbhag 5 · 10^9 pairs hai: bahut slow. Hume lagbhag O(n) guna ek chhota factor chahiye.
- Kaunse characters? **Sirf `a` se `z`, 26 letters.** Ye chhota alphabet poore hal ki chaabi hai, to ise yaad rakho.
- `k` kitna bada? **1 se 10^5 tak.** Ye `n` se bada ho sakta hai; tab koi tukda accha nahi ho sakta aur jawab 0 hai.
- Agar `k = 1`? Jo letter aata hai wo definition se kam se kam ek baar aata hai, to poori string acchi hai: jawab `n` hai.
- Kya string 1 hi letter dohraaya hua ho sakti hai? **Haan.** Tab jawab `n` hai agar `n ≥ k`, warna 0.

### Output ke sawaal

- Kya print hota hai? **1 integer: lambai,** 1 aur `n` ke beech, ya 0.
- Kya hum tukda khud print karte hain? **Nahi,** sirf uski lambai. Agar 2 tukde barabar hon, to lambai waise bhi same hai.
- Kya `k ≤ n` hone par bhi jawab 0 ho sakta hai? **Haan.** Sample 2 me, `abcab` `k = 2` ke saath, har tukde me koi letter sirf ek baar hai.

Jawab zyada se zyada `10^5` hai, to har jagah `int` kaafi hai. Ye problem idea ke baare me hai, overflow ke baare me nahi.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch inputs haath se hal karte hain. Inhe hum aage aane wale har idea ko test karne me use karenge.

**Example 1:** Sample 1, `s = aaabbcbb`, `k = 2` → `5`.

**Kyun ye example?** Isme beech me ek akela letter, `c`, hai, jo string ko baant deta hai. Sabse accha tukda uske left me hai. Isme 1 rang ka accha tukda (`aaa`) aur 2 rangon ka lamba accha tukda (`aaabb`) bhi hai, to jawab ek baar me 1 letter dekh kar nahi milta.

**Example 2:** Sample 2, `s = abcab`, `k = 2` → `0`.

**Kyun ye example?** `a` aur `b` me se har ek poori string me do baar aata hai, par 2 copies hamesha akele `c` ke dono taraf hain. Har tukda bura hai. Ye check karta hai ki hum 0 print karein, aur dikhata hai ki poori string me letter ki ginti kaafi nahi: maayne tukde ke andar ki ginti rakhti hai.

**Example 3:** Sample 3, `s = xyzzyxxw`, `k = 2` → `7`.

**Kyun ye example?** 3 rang, aapas me mile hue, har ek kam se kam do baar, aur bilkul aakhir me 1 akela letter. Jawab lagbhag poori string hai.

**Example 4:** `s = aabb`, `k = 2` → `4`.

**Kyun ye example?** Ye chhota hai, poori string acchi hai, phir bhi pehla moti akela bura hai, pehle 3 moti `aab` bure hain, aur sirf chauthe moti ke baad tukda phir accha banta hai. Yahi input dikhata hai ki "accha" monotone nahi hai.

**Example 5:** `s = aaabc`, `k = 2` → `3`.

**Kyun ye example?** Sabse aam letter, `a`, aaraam se `k` tak pahunchta hai, par `b` aur `c` ek ek baar aate hain. Jo check sirf sabse aam letter dekhta hai wo `aaabc` ko accha kehta hai aur 5 print karta hai.

Haath wale run se pehle, ye raha Example 3 moti-ba-moti, poori string me har letter ki ginti ke saath:

| moti | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| rang | x | y | z | z | y | x | x | w |

`x` 3 baar aata hai, `y` 2 baar, `z` 2 baar aur `w` ek baar. Kyunki `w` poori string me sirf ek baar aata hai, koi accha tukda moti 8 nahi rakh sakta. Moti 1 se 7 `x` ki saari 3 copies aur `y` aur `z` ki dono copies rakhte hain, to wo tukda accha hai, aur moti 8 ke bina isse lamba kuch possible nahi. Yahan poori string ki jaldi ginti hi jawab de deti hai. Example 2 me nahi deti: `a` aur `b` dono poori string me do baar aate hain, phir bhi koi tukda `c` ko rakhe bina kisi ki bhi dono copies nahi rakhta. Poori string ki ginti batati hai ki kaunse letters deewar hain, par ye nahi ki kaunse tukde acche hain.

Chalo moti 1 se shuru karte hain aur Example 1 haath se hal karte hain. Hum tukde ko moti 1 se badhate hain aur har baar ginti likhte hain:

- `a`: `a` ek baar. Bura (`a < 2`).
- `aa`: `a` do baar. Accha, lambai 2.
- `aaa`: `a` 3 baar. Accha, lambai 3.
- `aaab`: `a` 3, `b` 1. Bura.
- `aaabb`: `a` 3, `b` 2. Accha, lambai 5.
- `aaabbc`: `c` 1. Bura. Aur `c` phir kabhi nahi aata, to moti 1 se har lamba tukda bhi bura hai.

Moti 2, 3, 4 ya 5 se shuru karna usi cheez ke chhote versions deta hai, aur moti 7 se shuru karna `bb` deta hai, lambai 2. Moti 6 se shuru karne ka matlab `c` andar hai: hamesha bura. To jawab 5 hai.

Dekho moti 1 se tukda badhte waqt acchapan kaise badla: **bura, accha, accha, bura, accha, bura.** Ye aage peeche palat-ta rehta hai.

Observations:

- **Ek moti jodne se accha tukda bura ban sakta hai.** Ek naya letter ginti 1 ke saath aata hai, `k` se neeche (`aaa` → `aaab`).
- **Ek moti jodne se bura tukda accha bhi ban sakta hai.** Jo letter `k` se neeche tha wo `k` tak pahunch jaata hai (`aaab` → `aaabb`).
- **Jo letter poori string me `k` se kam baar aata hai wo kabhi acche tukde ke andar nahi ho sakta.** Jaise Example 1 me `c`. Aisa letter ek deewar hai jo string ko hisson me kaat-ta hai.
- **Sirf 26 letters hain,** to acche tukde me 1 se 26 tak alag letters hote hain.

### Ek galat mod: 1 window, bura ho to shrink

"Kisi shart wala sabse lamba window" ke liye lesson ka template ye hai:

```
l = 0
for r = 0 .. n - 1:
    add s[r]
    while the window [l, r] is bad:
        remove s[l]; l++
    best = max(best, r - l + 1)
```

Chalo ise Example 4, `aabb`, `k = 2` par chalate hain. `r = 0` par window `a` hai, `a` ek baar ke saath: bura. To loop `a` hata deta hai, aur window khaali hai. `r = 1` par window akela doosra `a` hai: phir bura, hata diya. Har `b` ke saath bhi yahi hota hai. Window kabhi accha nahi hota, aur template **0 print karta hai. Par ye galat jawab deta hai!** Poori string `aabb` acchi hai.

Template ne pehla `a` isliye phenka kyunki window `a` bura tha. Par `a` samasya nahi tha; use bas saathi chahiye tha. Ek aur `a` use theek kar deta.

**Seekh: shrink hone wala window sirf tab sahi hai jab shart monotone ho: agar window accha hai, to uske andar ka har window bhi accha hai ("longest" ke liye), to bure window ko accha banane ka ek hi tareeka shrink karna hai.** Yahan bura window **badhkar** accha ban sakta hai, to shrink karna jawab ko barbaad kar sakta hai. Lesson ki bhasha me: "shart tooti ho to shrink karo" jaisa ek rule nahi hai, kyunki shart dono taraf se theek ho sakti hai.

### Doosra galat mod: sirf sabse aam letter dekho

Ek lalchaata shortcut: "tukda tab accha hai jab uska sabse aam letter `k` tak pahunche". Ise track karna aasaan hai, aur ye `aaaa` par sahi hai. Ise Example 5, `aaabc`, `k = 2` par chalao: poori string ka sabse aam letter `a` hai, 3 baar, to ye kehta hai ki poori string acchi hai, aur **5 print karta hai. Par ye galat jawab deta hai!** `b` aur `c` ek ek baar aate hain; jawab `aaa` hai, lambai 3.

**Seekh: shart tukde ke har letter ke baare me hai, sabse zyada kam aane walon ke baare me.** Acchapan wo letters tay karte hain jo neeche hain, sabse chhoti ginti wale. Jo check window ko 1 bade number me samet deta hai wo unhe chook jaata hai. Hume har pal pata hona chahiye ki window ke kitne letters `k` se neeche hain.

### Brute force

Sabse seedha sahi idea: har tukda try karo. Fixed start `l` ke liye `r` ko `l` se badhao, 26 counts rakho, aur har naye moti ke baad saare 26 letters check karo: har ginti 0 ho ya kam se kam `k`.

```
best = 0
for l = 0 .. n - 1:
    cnt[0..25] = 0
    for r = l .. n - 1:
        cnt[s[r]]++
        if every cnt[c] is 0 or >= k:
            best = max(best, r - l + 1)
print best
```

Ye saaf taur par sahi hai: har tukda bilkul waise check hota hai jaise statement kehta hai.

Ye kitna slow hai? `n = 10^5` ke liye lagbhag `n^2 / 2 = 5 · 10^9` tukde hain, aur har check 26 letters dekhta hai: lagbhag `1.3 · 10^11` steps. Bahut zyada slow; iska hamara C++ version bade tests par kai seconds chalta hai.

Kya check O(1) ho sakta hai? Haan: `0 < cnt < k` wale letters ka ek counter `bad` rakho, aur 1 ginti badalne par use update karo. Isse 26 ka factor hat jaata hai, par `5 · 10^9` tukde 1 second ke liye phir bhi bahut zyada hain. Asli barbaadi check me nahi; ends ke saare pairs try karne me hai. Window sirf O(n) pairs try karta, agar bas shart monotone hoti. To sawaal ban jaata hai: **shart ko monotone kaise banayein?**

### Optimal

Ye raha wo idea jisse ye problem chalti hai. **Alag letters ki ginti fix karo.**

`t` ko 1 se 26 tak ka ek number maano. Ek chhota sawaal poochho: "**theek** `t` alag letters wala sabse lamba accha tukda kya hai?" Poori problem ka jawab `t = 1, 2, ..., 26` par sabse accha jawab hai.

`t` fix karne se madad kyun milti hai? Kyunki shart "window me **zyada se zyada** `t` alag letters hain" monotone hai. Agar window me zyada se zyada `t` letters hain, to uske andar ke har window me bhi zyada se zyada `t` letters hain: moti hatane se sirf letters hat sakte hain, kabhi judte nahi. Aur agar window me `t` se zyada letters hain, to use gherne wale har window me bhi `t` se zyada hain. Theek aisi hi shart longest-window template sambhaalta hai. To fixed `t` ke liye:

```
for r = 0 .. n - 1:
    add s[r]
    while the window has more than t different letters:
        remove s[l]; l++
    // now [l, r] is the LONGEST window ending at r with at most t letters
    if the window has exactly t letters and all t have count >= k:
        best = max(best, r - l + 1)
```

Window ab shrink karne ka faisla "kya ye tukda accha hai?" poochh kar nahi karta. Ye sirf monotone wajah se shrink karta hai, bahut zyada letters. Acchapan baad me check hota hai, template ke banaye windows par ek filter ki tarah.

**Par ye kaafi kyun hai?** Template har `r` ke liye sirf 1 window dekhta hai, zyada se zyada `t` letters wala sabse lamba. Accha tukda chhota ho sakta hai aur baad me shuru ho sakta hai. Chalo saabit karte hain ki sabse accha tukda phir bhi milta hai.

Sabse accha accha tukda `P = s[L..R]` lo, aur `t*` ko uske alag letters ki ginti maano. Pass `t = t*` dekho, us pal jab `r = R`. Window `[l, R]` `R` par khatam hone wala zyada se zyada `t*` letters wala sabse lamba window hai. `P` khud `R` par khatam hota hai aur usme `t*` letters hain, to window kam se kam `P` jitna lamba hai: `l ≤ L`. To window `P` ko **rakhta** hai. Ab:

- Window me `P` ke saare `t*` letters hain, aur usme zyada se zyada `t*` letters hain. To usme **theek** `P` ke letters hain, aur koi nahi.
- Un letters me se har ek window me kam se kam utni baar aata hai jitna `P` me, kyunki window `P` ko rakhta hai. `P` me har ek kam se kam `k` baar aata hai. To window me bhi.

To window accha hai, theek `t*` letters ke saath, aur check uski lambai note karta hai, jo kam se kam `|P|` hai. Aur window khud ek accha tukda hai, to uski lambai zyada se zyada best hai. Isliye pass `t*` theek sabse acchi lambai note karta hai. Aur kuch isse zyada note nahi kar sakta, kyunki hum sirf acche tukde note karte hain.

Dekho us argument me kya hua: pass `t*` me window `P` se **lamba** ho sakta hai, par wo sirf unhi letters ki aur copies jod sakta hai, jo use accha rakhti hain. Isiliye letters ki ginti fix karna kaam karta hai: letters ka set tay ho to lamba kabhi bura nahi.

**Check ko O(1) rakhna.** Window ke liye hum 3 cheezein rakhte hain:

- `cnt[c]`: window me letter `c` ke motiyon ki ginti.
- `uniq`: `cnt ≥ 1` wale letters ki ginti, window ke alag letters.
- `good`: `cnt ≥ k` wale letters ki ginti.

Jab letter `x` ka moti aata hai:

```
cnt[x]++
if cnt[x] == 1: uniq++     // a new letter in the window
if cnt[x] == k: good++     // x just reached k
```

Jab letter `y` ka moti jaata hai:

```
if cnt[y] == k: good--     // y is about to drop below k
cnt[y]--
if cnt[y] == 0: uniq--     // y is gone from the window
```

Window tab accha hai jab `uniq == good`: usme har letter `k` tak pahunch gaya. Pass ke saath milakar hum `uniq == t && good == t` test karte hain. Har update O(1) hai, to har pass O(n) hai.

Jaane wale case me order ka dhyaan rakho: hum `cnt[y] == k` ko ghatane se **pehle** compare karte hain, kyunki yahi wo pal hai jab `y` `k` se `k - 1` par girta hai. Aur jab `k = 1`, aane wala moti `uniq` aur `good` dono badhata hai, aur jaane wala dono ghatata hai, jo sahi hai: `k = 1` ke saath har maujood letter theek hai.

**Kya test me `uniq == t` sach me chahiye?** Iske bina akela test `good == t` galat hoga: 3 letters wala window, jinme 2 `k` par hain, pass `t = 2` me paas ho jaayega. Par test `uniq == good`, `t` ko ignore karke, bhi sahi hoga: ye kehta hai "har maujood letter `k` tak pahunch gaya", jo theek acchapan hai, aur upar ke saboot ko sirf window ka accha hona chahiye. Hum `uniq == t && good == t` likhte hain kyunki ye saaf batata hai ki kaunsa pass kaunse tukde dhoondhne ke liye hai, aur kyunki zyadatar log yahi roop yaad rakhte hain. Dono theek hain; akela `good == t` nahi.

Chalo Example 1 chalate hain, `s = aaabbcbb`, `k = 2`. String me 3 alag letters hain, to hume sirf `t = 1, 2, 3` chahiye; jis pass ka `t` poori string ke letters se bada ho usme kabhi `uniq == t` nahi ho sakta.

**Pass `t = 1`:** window sirf 1 letter rakhta hai.

| r | moti | window | uniq | good | accha tukda? | best |
|---|---|---|---|---|---|---|
| 0 | a | a | 1 | 0 | nahi | 0 |
| 1 | a | aa | 1 | 1 | haan, 2 | 2 |
| 2 | a | aaa | 1 | 1 | haan, 3 | 3 |
| 3 | b | b | 1 | 0 | nahi | 3 |
| 4 | b | bb | 1 | 1 | haan, 2 | 3 |
| 5 | c | c | 1 | 0 | nahi | 3 |
| 6 | b | b | 1 | 0 | nahi | 3 |
| 7 | b | bb | 1 | 1 | haan, 2 | 3 |

`r = 3` par `b` 2 letters bana deta hai, to window left se tab tak shrink hota hai jab tak saare `a` moti chale na jaayein.

**Pass `t = 2`:** zyada se zyada 2 letters.

| r | moti | window | uniq | good | accha tukda? | best |
|---|---|---|---|---|---|---|
| 0 | a | a | 1 | 0 | nahi | 3 |
| 1 | a | aa | 1 | 1 | nahi (uniq 2 nahi) | 3 |
| 2 | a | aaa | 1 | 1 | nahi | 3 |
| 3 | b | aaab | 2 | 1 | nahi | 3 |
| 4 | b | aaabb | 2 | 2 | haan, 5 | 5 |
| 5 | c | bbc | 2 | 1 | nahi | 5 |
| 6 | b | bbcb | 2 | 1 | nahi | 5 |
| 7 | b | bbcbb | 2 | 1 | nahi | 5 |

`r = 5` par `c` 3 letters bana deta hai, to saare `a` moti chale jaate hain; window `bbc` hai. Uske baad `c` 2 letters wale har window me rehta hai, aur kabhi 2 tak nahi pahunchta, to aur kuch note nahi hota.

**Pass `t = 3`:** zyada se zyada 3 letters. Window poori string, `aaabbcbb`, tak badhta hai, `uniq = 3` ke saath, par `c` 1 par hai, to `good` zyada se zyada 2 hai. Kabhi accha nahi. Jawab 5 hi rehta hai.

Ab Example 2, `s = abcab`, `k = 2`, jahan jawab 0 hai. Isme 3 letters hain, to phir 3 passes.

- **Pass `t = 1`:** window hamesha 1 letter ki run hai. `abcab` me har run ki lambai 1 hai, to `good` 0 rehta hai. Kuch nahi.
- **Pass `t = 2`:** windows hain `a`, `ab`, `bc` (`c` `a` ko bahar dhakelta hai), `ca` (doosra `a` `b` ko bahar dhakelta hai), `ab`. Har ek me uske letters ek ek baar hain. Kuch nahi.
- **Pass `t = 3`:** window `abcab` tak badhta hai, `a` aur `b` do baar ke saath, to `good = 2`, par `c` ek baar hai, aur `uniq = 3`. Accha nahi. Kuch nahi.

Jawab 0 hi rehta hai. Ye observations wali "deewar" kaam karte hue hai: `c` har us window me hai jo kisi bhi cheez ki 2 copies rakhne layak lamba hai.

Aur Example 4, `s = aabb`, `k = 2`, wo input jisne akele window ko toda tha. Pass `t = 1` `aa` (lambai 2) note karta hai; `r = 2` par `b` `a` motiyon ko bahar dhakelta hai, aur `r = 3` par `bb` sirf 2 lamba hai. Pass `t = 2` ko kabhi shrink nahi karna padta, kyunki string me sirf 2 letters hain: uska window `a`, `aa`, `aab`, `aabb` hai. `aab` par `good = 1` par `uniq = 2`: accha nahi, par **window phenka nahi jaata**, kyunki shrink ka rule sirf `uniq` dekhta hai. `aabb` par `good = 2 = uniq`: note hua, lambai 4. Yahi wo marammat hai jiska intezaar akela window nahi kar paaya.

Code me hum sirf tab note karte hain jab lambai `best` se aage nikle, to pass `t = 1` 2 aur phir 3 note karta hai, aur pass `t = 2` 5 note karta hai. Aakhir ka dry run yahi dikhata hai.

**Har pass O(n) kyun hai?** 1 pass me `r` 0 se `n - 1` tak ek baar chalta hai, aur `l` sirf right jaata hai, kul milakar zyada se zyada `n` baar. Har moti ek baar aata hai aur zyada se zyada ek baar jaata hai. To 1 pass O(n) hai, aur 26 passes O(26 · n) hain: har moti har pass me ek baar aata aur jaata hai, `n = 10^5` ke liye kul milakar lagbhag `5 · 10^6` moves.

**C++.**

```cpp
int best = 0;
for (int t = 1; t <= letters; t++) {
    int cnt[26] = {0};
    int uniq = 0, good = 0, l = 0;
    for (int r = 0; r < n; r++) {
        int x = s[r] - 'a';
        cnt[x]++;
        if (cnt[x] == 1) uniq++;
        if (cnt[x] == k) good++;
        while (uniq > t) {
            int y = s[l] - 'a';
            if (cnt[y] == k) good--;
            cnt[y]--;
            if (cnt[y] == 0) uniq--;
            l++;
        }
        if (uniq == t && good == t) best = max(best, r - l + 1);
    }
}
```

`letters` poori string ke alag letters ki ginti hai, zyada se zyada 26. Loop ke andar `int cnt[26] = {0};` har pass ko taaza counts deta hai; inhe reset karna bhool jaao to pichhle pass ki ginti aage jaati hai aur sab toot jaata hai. 26 ka saada array `unordered_map<char, int>` se tez aur saral hai, jo lesson ka C++ note bhi kehta hai.

**Java.**

```java
int best = 0;
for (int t = 1; t <= letters; t++) {
    int[] cnt = new int[26];
    int uniq = 0, good = 0, l = 0;
    for (int r = 0; r < n; r++) {
        int x = s.charAt(r) - 'a';
        cnt[x]++;
        if (cnt[x] == 1) uniq++;
        if (cnt[x] == k) good++;
        while (uniq > t) {
            int y = s.charAt(l) - 'a';
            if (cnt[y] == k) good--;
            cnt[y]--;
            if (cnt[y] == 0) uniq--;
            l++;
        }
        if (uniq == t && good == t) best = Math.max(best, r - l + 1);
    }
}
```

`new int[26]` zero se bhara hota hai, to har pass saaf shuru hota hai. Yahan `int[26]` `HashMap<Character, Integer>` se kaafi aage hai: na boxing, na hashing, aur `10^5` motiyon par 26 passes ka matlab laakhon updates.

### Doosra raasta: akele letters par divide and conquer

Ek doosra classic hal bhi hai, jaanne layak. Poori string me har letter gino. Agar koi letter string me `k` se kam baar aata hai, to wo kabhi acche tukde ke andar nahi ho sakta: wo ek deewar hai. To **aise letter ke har moti par string ko kaato** aur har hisse ko alag se, recursively, hal karo. Agar koi letter `k` se neeche nahi, to poora current hissa accha hai: uski lambai return karo.

Example 1 par: `aaabbcbb` me `c` ek baar aata hai, 2 se neeche. `c` par kaato: hisse `aaabb` aur `bb`. `aaabb` me `a` ke 3 aur `b` ke 2 hain, dono theek: poora hissa accha hai, lambai 5. `bb` me theek: lambai 2. Jawab 5 hai.

Example 2, `abcab` par: `c` ek baar aata hai, to uspar kaato: `ab` aur `ab`. Har hisse me `a` aur `b` ek baar aate hain, 2 se neeche, to phir kaato, aur hisse akele letters ban jaate hain, phir khaali. Kuch accha nahi: 0. Dhyaan do ki poori string me `a` deewar **nahi** tha (wo do baar aata hai), par hisse `ab` ke andar wo deewar **hai**. Isiliye ye tareeka recurse karta hai.

Ye kitna tez hai? Har kaat ek aise letter par hoti hai jo phir uske neeche ke har hisse se gaayab ho jaata hai, to recursion me neeche jaate hue har level me kam se kam 1 letter kam hota hai. Gehrai zyada se zyada 26 hai, aur har level kul milakar O(n) ginti ka kaam karta hai. To ye bhi O(26 · n) hai. Is problem ke liye dono tareeke theek hain. Hum yahan window wala version sikhate hain kyunki ye chapter ka idea hai, aur kyunki "window ko monotone banane ke liye ek parameter fix karo" bahut se aise problems par kaam karta hai jahan koi deewar nahi hoti.

> **Note:** "Ek aur parameter fix karo taaki window ki shart monotone ban jaaye" ek pattern hai jo tumhe phir milega. Ye tab kaam karta hai jab us extra parameter ki kam values hon, jaise yahan 26 letters, ya rangon, digits ya types ki chhoti ginti. Keemat har value ka 1 pass hai, to chunne se pehle check karo ki `values × n` time limit me aata hai.

**Complexity ke dabbe.** Brute force O(26 · n^2) hai, ya smart check ke saath O(n^2). String sort karne se motiyon ka order barbaad hota hai, jo tukdon ko define karta hai. Jawab ki lambai par binary search fail hota hai kyunki acchapan lambai me bhi monotone nahi: lambai 4 ka accha tukda hone ka matlab ye nahi ki lambai 3 ka bhi hai (Example 4: `aabb` accha hai, aur `aa` aur `bb` bhi, par lambai 3 ka koi tukda accha nahi). `t` par passes O(26 · n) dete hain. Kyunki saare `n` moti padhne hi hain, aur alphabet fixed hai, ye utna accha hai jitna hume chahiye.

## Code likho

Agar passes aur 3 counters saaf hain, to code chhota hai. Pehle sanity checks:

- Kya har pass `cnt` sab 0, `uniq = 0`, `good = 0` aur `l = 0` ke saath shuru hota hai?
- Jab moti aata hai: `cnt++`, phir 1 par `uniq++`, phir `k` par `good++`?
- Jab moti jaata hai: ghatane se **pehle** `cnt == k` ho to `good--`, phir `cnt--`, phir 0 par `uniq--`?
- Kya `while` sirf `uniq > t` ke liye shrink karta hai, kabhi "tukda bura hai" ke liye nahi?
- Kya tukda sirf tab note hota hai jab `uniq == t` aur `good == t`?
- Kya `k = 1` `n` deta hai, aur `k > n` 0 deta hai?
- Kya jawab 0 se shuru hota hai, taaki "koi accha tukda nahi" 0 print kare?

**Har check kahan baitha hai, ye maayne rakhta hai.** Aate waqt dono tests, `cnt[x] == 1` aur `cnt[x] == k`, badhane ke baad aate hain; jab `k = 1` dono sach hain, aur dono counters badhte hain, jo sahi hai. Jaate waqt `good` wale test ko wo pal pakadna hai jab letter `k` se `k - 1` par girta hai. To ya to ghatane se pehle `cnt[y] == k` test karo, jaisa hamara code karta hai, ya uske baad `cnt[y] == k - 1` test karo; dono wahi pal pakadte hain. Bug inhe milana hai: ghatane ke baad `cnt[y] == k` test karna tab chalta hai jab ginti `k + 1` se `k` par girti hai, jo galat pal hai, to `good` sach se door bhatakta hai aur jawab galat ho jaate hain.

**Jaldi rukna.** Jis pass ka `t` poori string ke alag letters se bada ho usme kabhi `uniq == t` nahi ho sakta, to references `t` ko sirf us number tak chalate hain. Ek aur jaldi skip: `t` letters wale acche tukde me kam se kam `t · k` moti hote hain, to agar `t · k > n` wo pass kuch note nahi kar sakta. Ye time bachaate hain par sahi hone ke liye zaroori nahi.

**Input ke baare me.** Input 2 numbers aur `10^5` letters tak ka 1 word hai. C++ me `ios::sync_with_stdio(false)` ke saath `cin >> n >> k >> s` use ek baar me padhta hai. Java me `In` class ka `next()` poora word 1 token ki tarah deta hai. Letters ko numbers `0..25` (`s[i] - 'a'`) ki tarah rakho taaki wo seedhe `cnt` ko index karein.

**Ise brute force ke against test karo.** 2 ya 3 letters par 10 tak lambai ki random strings aur 1 se 4 tak `k` ke saath ek chhota stress loop 1-window bug turant aur sabse-aam-letter bug kuch koshishon me pakad leta hai. Jaan-boojh kar kam letters use karo: saare 26 letters ke saath random chhoti strings lagbhag kabhi acchi nahi hoti, aur har program 0 print karta hai.

[[code-tabs]]

C++ aur Java code passes ko line by line follow karte hain, unhi 3 counters ke saath. C version har pass me 26 ints ka array use karta hai aur word ko `%s` se `n + 1` chars ke buffer me padhta hai. JavaScript version letters ko `Int32Array` me aur counts ko har pass me naye `Int32Array(26)` me rakhta hai. Python version lists ke saath yahi karta hai; `n = 10^5` aur 26 passes tak bhi ye apni time limit ke kaafi andar rehta hai, kyunki har step kuch list operations hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum har pass shuru hote dekhte hain, aur har wo pal jab ek window ab tak ke best se lamba accha tukda nikalta hai.

[[visual:lonely-colour-dry-run]]

Pass 1 `aa` aur `aaa` note karta hai, pass 2 `aaabb` note karta hai, aur pass 3 ko kuch nahi milta, kyunki akela `c` uske banaye har window me hai. Jawab 5 print hota hai.

**Time complexity:** O(26 · n). Zyada se zyada 26 passes hain, aur har pass me har moti window me ek baar aata hai aur zyada se zyada ek baar jaata hai, har move par O(1) kaam ke saath. `n = 10^5` ke liye ye lagbhag `5 · 10^6` saade steps hain, brute force ke lagbhag `1.3 · 10^11` ke muqable.

**Space complexity:** string rakhne ke liye O(n), aur counts ke liye O(26).

Dilchasp observations:

- **Kuch shartein monotone nahi hoti, aur template ko monotone chahiye.** "Har letter kam se kam `k` baar" moti jodne se toot bhi sakti hai aur theek bhi ho sakti hai. Lesson ka template sirf tab kaam karta hai jab badhna sirf tod sake aur shrink sirf theek kar sake.
- **1 aur parameter fix karna monotonicity wapas la sakta hai.** "Zyada se zyada `t` letters" monotone hai. Uske andar unhi letters ke aur moti kabhi nuksaan nahi karte. To template kaam karta hai, har `t` ke liye ek baar.
- **Alphabet ka size ek sansaadhan hai.** 26 passes saste hain. `10^5` possible values ke saath yahi trick phir O(n^2) hogi; tab divide and conquer ka nazariya ya koi alag idea chahiye.
- **Deewarein.** Jo letter kisi range me `k` se kam copies rakhta hai wo us range me kabhi acche tukde ke andar nahi ho sakta. Ye divide and conquer hal ka dil hai, aur ye Sample 2 bhi samjhata hai.
- **Acchapan lambai me bhi monotone nahi,** to jawab par binary search bhi fail hota hai.
- **`uniq == good`** counters sahi hon to poora acchapan test hai: har maujood letter `k` tak pahunch gaya.

Humne ise kaise test kiya:

- Brute force ne, har tukda check karke, har chhota test check kiya.
- `aabb` `k = 2` ke saath, samples aur bahut se random tests akele shrink hone wale window ko pakadte hain.
- `aaabc` `k = 2` ke saath aur aisi strings jahan 1 letter bahut aam hai sabse-aam-letter check ko pakadti hain.
- `k = 1` (jawab `n`), `k > n` (jawab 0), 1 letter dohraaya hua, aur saare letters alag extreme cases check karte hain.
- Aisi strings jinme rare letters is tarah rakhe hain ki har ek `k` se kam baar aaye, string ko hisson me kaat-ti hain; jawab 1 hisse ke andar hai.
- Patches se bani strings, har patch apne 1 se 4 letters ke saath, aise jawab deti hain jo string ke beech me shuru aur khatam hote hain.
- `10^5` motiyon ki strings O(n^2) brute force ko pakadti hain.

Aam galtiyan:

- Bina `t` ke, 1 window ke saath, tukda bura ho to shrink karna.
- Sirf sabse aam letter check karna, ya sirf wo letter jo abhi aaya.
- Window ko tab note karna jab `good == t` par `uniq` `t` se kam ho, ya `uniq == t` poori tarah bhool jaana aur bure windows note karna.
- Ghatane ke baad test `cnt == k` ke saath `good` update karna, jo wo pal chook jaata hai jab letter `k` se neeche girta hai.
- Passes ke beech `cnt`, `uniq`, `good` aur `l` reset na karna.
- 26 letters ke liye `HashMap<Character, Integer>` ya `unordered_map` use karna, jo sahi hai par 26 passes me slow.

Is chapter ke related problems: `longest-k-distinct-letters` (zyada se zyada `k` alag letters wala window, jo theek is problem ka 1 pass hai), `longest-at-most-two-kinds` (wahi window `t = 2` ke saath) aur `min-window-all-letters` (ek sabse chhota window jiski shart letters ki ginti ke baare me hai).

Interview follow-ups:

- **Agar alphabet bada ho, jaise `10^9` tak koi bhi integer?** `t` par passes ab saste nahi. Deewaron par divide and conquer use karo: current range me `k` se kam baar aane wali har value par kaato, counts ke liye hash map ke saath. Iska worst case `d` alag values ke liye O(n · d) hai, kyunki gehrai `d` ke saath badh sakti hai, par zyadatar inputs par ye usse kaafi tez hai.
- **Agar hume lambai ke saath tukda bhi chahiye?** Note karte waqt `best` ke saath `l` aur `r` store karo. Sabse lambe tukdon me se koi bhi chalega jab tak interviewer sabse left wala na maange.
- **Agar shart "har maujood letter theek `k` baar aaye" ho?** Ab fixed letters ke saath bhi lamba hamesha behtar nahi. Theek `k` ginti wale letters ka counter rakho aur tab bhi shrink karo jab koi letter `k` se upar jaaye; `t` fix ho to theek `t · k` motiyon ka window hi ek possible lambai hai, to har `t` ke liye size `t · k` ka fixed-size window ise hal karta hai.
- **Agar hume acche tukdon ki ginti chahiye?** Ek pass ke andar saare windows acche nahi hote, to ginti me zyada dhyaan chahiye; har `t` aur har `r` ke liye theek `t` letters dene wale starts ek range banate hain, aur uske andar tum wo starts ginte ho jahan `good == t`. Ye ek mushkil exercise hai, practice ke liye acchi.
- **Agar sawaalon ke beech updates akele moti badlein?** Tab string par ek segment tree jo har node par counts rakhe "kya ye range acchi hai" O(26 log n) me bata sakta hai, par sabse lamba accha tukda online dhoondhna kaafi mushkil hai; ye imaandaari se kaho.

**Revision card:** acchapan monotone nahi, to `t` = alag letters ki ginti fix karo, 1 se 26; har pass me zyada se zyada `t` letters wala longest window; `cnt[26]`, `uniq` aur `good` (ginti `≥ k`) rakho; jab `uniq == t` aur `good == t` ho tab note karo; O(26 · n); akele letters par divide and conquer bhi kaam karta hai.

**Jab window ki shart ek hi move se toot bhi sake aur theek bhi ho sake, to ek aur cheez fix karne ko dhoondho: letters ki ginti tay ho jaaye to lamba kabhi bura nahi, aur purana template phir kaam karta hai.**
