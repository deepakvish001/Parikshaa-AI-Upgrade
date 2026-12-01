## Samasya

**Chitthiyon ki ek row `s` di hai, har chitthi par `a` se `z` tak ka gaon code. Row ko bagal-bagal wali chitthiyon ke sabse zyada boxes me kaato, taaki 1 gaon ki saari chitthiyan ek hi box me hon. Boxes ki ginti aur left se right unke sizes print karo.**

```
Input:
8
abacbdee

Output:
3
5 1 2
```

2 letters `a` positions 0 aur 2 par hain, aur 2 letters `b` positions 1 aur 4 par. To `a`, `b` aur unke beech ka `c` 1 box share karte hain: `abacb`, 5 letters. `d` ek baar aata hai, to use apna box milta hai. 2 letters `e` aakhri box banate hain. Ye 3 boxes hain, aur koi split 4 nahi banata.

## Samasya samjho

Turant code par mat koodo. Greedy problem jaldi ke andaaze ki saza baaki problems se zyada deta hai, to pehle theek se samjho ki poochha kya hai.

- **Row ka order wahi rehta hai.** Box un letters ka run hai jo ek doosre ke bagal me khade hain. Hum letters kabhi idhar-udhar nahi karte. To split bas padosi letters ke beech **cut points** ka chunaav hai.
- **Van ka niyam:** har gaon code `c` ke liye, har letter `c` ek hi box me hai. String ki bhasha me: **har letter sirf 1 part me aata hai.**
- **Lakshya:** **sabse zyada** boxes. Sabse kam nahi, sabse barabar nahi.
- **Output:** ginti `k`, phir left se right `k` sizes. Sizes ka jod `n` hai.

Ye raha Sample 1 positions ke saath, jise hum poore raaste use karenge:

| position | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| letter | a | b | a | c | b | d | e | e |

Position 4 aur position 5 ke beech cut theek hai: left side me `a b c` hai, right side me `d e`, aur koi letter dono taraf nahi. 2 aur 3 ke beech cut theek nahi: `b` left me 1 par hai aur right me 4 par.

> **Note:** Interview me sabse pehle poochho "kya main letters ka order badal sakta hoon?" aur "sabse zyada parts ya sabse kam?". Agar letters hil sakte, to jawab bas alag letters ki ginti hota. Order hi is problem ko asli banata hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n and s -> decide where to cut -> print k and the k sizes
```

### Input ke sawaal

- Row kitni lambi? **1 se 5 · 10^5 letters tak.**
- Kaun se characters? **Sirf `a` se `z`.** Na spaces, na capitals.
- Kya koi letter sirf ek baar aa sakta hai? **Haan.** Tab wo kuch bhi force nahi karta.
- Kya poori row 1 hi letter ho sakti hai? **Haan.** Tab wo 1 box hai.
- Kya saare 26 letters hamesha hote hain? **Nahi.** Koi bhi subset aa sakta hai.

### Output ke sawaal

- Kya jawab hamesha hai? **Haan.** Poori row 1 box ki tarah niyam maanti hai.
- Zyada se zyada kitne boxes? **26.** Har box me kam se kam 1 gaon hai, aur ek gaon sirf 1 box me rehta hai, to boxes alag letters se zyada nahi ho sakte. Lambi row ke liye bhi output line chhoti hai.
- Kya 2 alag splits dono ke sabse zyada boxes ho sakte hain? **Nahi.** Hum prove karenge ki best split unique hai, isliye checker sizes ko exact compare kar sakta hai.
- Koi overflow? **Nahi.** Sizes zyada se zyada `5 · 10^5` hain, to `int` theek hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch rows ke saath haath se khelte hain.

**Example 1:** Sample 1, `abacbdee` → `3` boxes, `5 1 2`.

**Kyun ye example?** Isme ek box hai jise **badhna** padta hai: pehla `a` sirf position 2 tak pahunchne ko kehta hai, par raaste me uthaya `b` position 4 tak pahunchne ko kehta hai. Isme ek letter bhi hai jo ek baar aata hai (`d`) aur bilkul ant me ek box.

**Example 2:** `kabaddi` → `4` boxes, `1 3 2 1`.

**Kyun ye example?** Isme alag sizes ke 4 boxes hain, jinme 1 letter wale 2 boxes hain, shuru me aur ant me. Aur `aba` ke andar letter `b` `a` se pehle khatam hota hai, jo neeche kaam aayega.

**Example 3:** `abba` → `1` box, `4`.

**Kyun ye example?** Ye sabse chhoti row hai jahan ek natural greedy galat jaata hai. Letter `b` position 2 par khatam hota hai, par box wahan khatam nahi hai, kyunki pehla `a` abhi aakhri `a` ka intezaar kar raha hai.

**Example 4:** `abab` → `1` box, `4`.

**Kyun ye example?** Ye ek doosre natural greedy ko todta hai. Pehla letter `a` position 2 par khatam hota hai, par box ke andar ka `b` baad me, position 3 par, khatam hota hai.

Chalo Example 1 ki position 0 se shuru karte hain aur ek sorter ki tarah sochte hain. Pehle box me position 0, letter `a`, hona hi hai. Wo kahan khatam ho sakta hai?

- Wo position 2 se pehle khatam nahi ho sakta, kyunki doosra `a` 2 par hai. To box kam se kam `aba` hai (positions 0 se 2).
- Par `aba` me ek `b` hai, aur aakhri `b` position 4 par hai. To box ko 4 tak pahunchna hai: `abacb`.
- Raaste me humne `c` (aakhri 3 par) aur phir se `b` (aakhri 4 par) uthaye. Koi bhi 4 se zyada nahi maangta.
- Position 4 par har dekha hua letter khatam hai. **Box yahan khatam ho sakta hai,** aur ye sabse chhota pehla box hai jo koi bhi sahi split rakh sakta hai.

Phir agla box 5 par `d` se shuru hota hai. Uski aakhri jagah 5 khud hai, to ye box turant khatam: size 1. Agla box 6 par `e` se shuru hota hai, jiski aakhri jagah 7 hai: size 2. Hume `5 1 2` milta hai.

Observations:

- **Box ka har letter box ke end ko kam se kam apni aakhri position tak kheenchta hai.** Poori row me letter `c` ki aakhri position ko `last[c]` kaho.
- **To `start` se shuru hone wala box andar ke letters ke sabse bade `last[c]` tak pahunchna hi chahiye.** Aur box badhne par andar ke letters ka set badhta hai, to ye "reach" right ki taraf khisakta reh sakta hai.
- **Position `i` ke theek baad cut tabhi allowed hai jab positions `0..i` ka koi letter `i` ke baad na aaye.** Doosre shabdon me, jab `max(last[s[0]], ..., last[s[i]]) = i`.
- **Zyada se zyada 26 boxes hain,** kyunki har box kam se kam 1 letter ka poora maalik hai.

### Ek lalchaane wala galat greedy

Is chapter ki seekh kehti hai: abhi sabse accha dikhne wala kadam lo. Yahan sabse accha dikhne wala kadam hai "jitni jaldi ho sake cut karo". Par "jitni jaldi ho sake" ko sahi naapna padta hai.

**Galat greedy 1: jab current letter khatam ho, cut karo.** Row par chalo; jab position `i` ka letter dobara nahi aata (`last[s[i]] = i`), uske baad cut karo. Sahi lagta hai: jo letter haath me hai wo poora ho gaya. `abba` par:

- position 0, `a`: aakhri `a` 3 par hai, cut nahi;
- position 1, `b`: aakhri `b` 2 par hai, cut nahi;
- position 2, `b`: aakhri `b` khud 2 hai. `abb` ke baad cut!
- position 3, `a`: ek box `a`.

Ye `2` boxes print karta hai, `3 1`. **Lekin ye galat jawab hai!** 2 letters `a` alag boxes me pahunch gaye, aur van ka niyam toot gaya. Sahi jawab 4 ka 1 box hai. Greedy ne sirf haath wala letter dekha aur box ke shuru me intezaar karte `a` ko bhool gaya. **Seekh: box tabhi poora hai jab uska har letter poora ho, sirf aakhri wala nahi.**

**Galat greedy 2: box wahan khatam hota hai jahan uska pehla letter khatam hota hai.** `start` par box shuru karo, seedhe `last[s[start]]` par koodo, wahan cut karo, dohraao. `kabaddi` par ye sanyog se chal jaata hai. `abab` par:

- box 0 par `a` se shuru hota hai, aur aakhri `a` 2 par hai, to box `aba` hai;
- agla box 3 par `b` se shuru hota hai: ek box `b`.

Ye `2` boxes print karta hai, `3 1`. **Lekin ye galat jawab hai!** Position 1 ka `b` aur position 3 ka `b` alag boxes me hain. Pehla letter box par sirf pehli maang hai; jo letters wo uthata hai wo nayi maangein rakhte hain. **Seekh: jab har uthayi cheez lakshya ko aage badha sakti hai, to lakshya ka running maximum rakho, pehla lakshya nahi.**

Dono galat greedy fast hain aur dono "obvious" hain. Lesson ki aadat hi ilaaj hai: **greedy par bharosa karne se pehle use 4 ya 5 letters ki row par todne ki koshish karo.** `abba` aur `abab` dhoondhne me 10 second lagte hain aur ek galat submission bach jaata hai.

### Brute force

Sabse surakshit idea seedhe cut ke niyam ko follow karta hai. Har position `i` ke liye baaki row par chal kar dekho ki uska letter aakhri baar kahan aata hai. Current box me dekhi gayi aisi sabse door jagah ko `reach` rakho, aur jab `i` `reach` ke barabar ho tab cut karo.

```
start = 0, reach = 0
for i = 0 .. n-1:
    lastPos = i
    for j = i+1 .. n-1:
        if s[j] == s[i]: lastPos = j
    reach = max(reach, lastPos)
    if i == reach:
        record a box of size reach - start + 1
        start = i + 1
```

Ye sahi hai, kyunki ye wahi `last` values nikaalta hai jo humne haath se nikaali, bas baar baar.

Kitna slow hai? Position `i` ke liye andar ka loop `n - 1 - i` baar chalta hai, to total lagbhag `n^2 / 2` hai. `n = 5 · 10^5` ke saath ye lagbhag `1.25 · 10^11` steps hain. Hamara C++ version `n = 2 · 10^5` ke liye hi 8 second se zyada leta hai, jabki limit 1 second hai. Bahut zyada slow.

Barbaadi kahan hai? Letter `e` ki aakhri position har baar poochhne par wahi number hai. Sirf 26 letters hain, to "aakhri wala kahan hai?" ke sirf 26 alag jawab hain. Har sawaal ek hi baar poochhna chahiye.

### Optimal

Do passes.

**Pass 1:** row par ek baar chalo aur `last[s[i]] = i` likho. Pass ke baad `last[c]` me har letter `c` ki aakhri position hai, kyunki baad ki positions pehle wali ko overwrite karti hain.

**Pass 2:** row par phir chalo 2 numbers ke saath: `start`, jahan current box shuru hota hai, aur `reach`, sabse door position jise current box ko cover karna hai.

- Position `i` par `reach = max(reach, last[s[i]])` set karo.
- Agar `i == reach`, to `start` se `i` tak ka box poora hai: uska size `reach - start + 1` likho, aur `i + 1` par naya box shuru karo.

Chalo Example 1, `abacbdee`, chalate hain. Pass 1 deta hai `last[a] = 2`, `last[b] = 4`, `last[c] = 3`, `last[d] = 5`, `last[e] = 7`.

| i | letter | last[letter] | reach | cut? |
|---|---|---|---|---|
| 0 | a | 2 | 2 | nahi |
| 1 | b | 4 | 4 | nahi |
| 2 | a | 2 | 4 | nahi |
| 3 | c | 3 | 4 | nahi |
| 4 | b | 4 | 4 | **haan, size 5** |
| 5 | d | 5 | 5 | **haan, size 1** |
| 6 | e | 7 | 7 | nahi |
| 7 | e | 7 | 7 | **haan, size 2** |

Output `3` aur `5 1 2` hai, haath wale run jaisa. Row 3 dekho: letter `c` turant khatam hai (`last[c] = 3 = i`), aur theek yahin galat greedy 1 cut karta. 4 ka `reach` hume rokta hai.

Ab `abba`: `last[a] = 3`, `last[b] = 2`. Position 0 par reach 3 ho jaata hai aur 3 hi rehta hai, to ek hi cut position 3 par hai: 4 ka 1 box. Aur `abab`: `last[a] = 2`, `last[b] = 3`. Position 0 ke baad reach 2 hai aur position 1 par 3 ho jaata hai, to phir se 1 box. Dono jaal running maximum se sambhal jaate hain, bina kisi special case ke.

Ek aur run, Example 2, `kabaddi`, par, kyunki ye 4 baar cut karta hai. Pass 1 deta hai `last[k] = 0`, `last[a] = 3`, `last[b] = 2`, `last[d] = 5`, `last[i] = 6`. Position 0 par `k` hai jiska `last = 0`, to reach 0 hai aur hum turant cut karte hain: 1 ka box. Agla box 1 se shuru hota hai. Position 1 par `a`, reach 3. Position 2 par `b` jiska `last = 2`, jo reach ko nahi hilata. Position 3 par `a`, aur ab `i = 3 = reach`: cut, `3 - 1 + 1 = 3` ka box. Position 4 par `d`, reach 5; position 5 doosra `d` hai, cut, 2 ka box. Position 6 par `i`, reach 6, cut, 1 ka box. Output `4` aur `1 3 2 1` hai. `aba` ke andar ka `b` theek wahi jagah hai jahan galat greedy 1 bhi bahut jaldi cut kar deta.

**C++.**

```cpp
int last[26] = {0};
for (int i = 0; i < n; i++) last[s[i] - 'a'] = i;
vector<int> sizes;
int start = 0, reach = 0;
for (int i = 0; i < n; i++) {
    reach = max(reach, last[s[i] - 'a']);
    if (i == reach) {
        sizes.push_back(reach - start + 1);
        start = i + 1;
    }
}
```

Array `last` me 26 slots hain, har letter ka ek, `s[i] - 'a'` se index kiya hua. Variable ko hum `reach` kehte hain, `end` nahi, kyunki `end` standard library me ek function ka naam bhi hai.

**Java.**

```java
int[] last = new int[26];
for (int i = 0; i < n; i++) last[s.charAt(i) - 'a'] = i;
List<Integer> sizes = new ArrayList<>();
int start = 0, reach = 0;
for (int i = 0; i < n; i++) {
    reach = Math.max(reach, last[s.charAt(i) - 'a']);
    if (i == reach) {
        sizes.add(reach - start + 1);
        start = i + 1;
    }
}
```

Wahi 2 passes. `s.charAt(i) - 'a'` letter ko 0 se 25 tak ke index me badalta hai.

### Greedy sahi kyun hai: wo aage rehta hai

Greedy ko proof chahiye, aur is wale ke paas saaf "stays ahead" argument hai.

Position `i` ko **safe** kaho agar `i` ke theek baad cut allowed hai, yaani agar positions `0..i` ka koi letter `i` ke baad nahi aata. Aakhri position `n - 1` bhi safe ginti hai (row wahin khatam hoti hai).

**Fact 1: hamara walk theek safe positions par cut karta hai.** Jab hum position `i` par hain, `reach` `start` se `i` tak ke letters ka sabse bada `last` hai. `start` se pehle ke saare letters `start` se pehle hi khatam ho chuke hain (isliye humne wahan cut kiya). To `reach = i` ka matlab hai `0` se `i` tak ka koi letter `i` ke baad use nahi hota: `i` safe hai. Aur agar `i` safe hai, to ab tak dekhe har letter ka `last ≤ i` hai, aur `last[s[i]] ≥ i`, to `reach` theek `i` hai aur hum cut karte hain. To greedy ke cuts saari safe positions hain, na zyada, na kam.

**Fact 2: koi bhi sahi split sirf safe positions par cut karta hai.** Agar koi split position `i` ke baad cut kare aur `i` safe na ho, to koi letter cut ke dono taraf aata hai, jo van ka niyam todta hai.

**Fact 3: har safe cut ek saath lena sahi hai.** Greedy split ka koi bhi box dekho, ek safe position se agli tak. Uske andar ka letter box se pehle nahi aa sakta (pehla cut safe tha) aur baad me bhi nahi (agla cut safe tha). To har letter sirf 1 box me hai.

Ab greedy ko kisi bhi sahi split se compare karo, box by box. Greedy ke cuts `g1 < g2 < ...` hon aur doosre split ke cuts `o1 < o2 < ...`. Fact 2 se har `o` ek safe position hai, aur Fact 1 se greedy **har** safe position par cut karta hai. To doosre split ke cuts greedy ke cuts ka subset hain. Khaas kar `g1 ≤ o1`, `g2 ≤ o2`, aur aage bhi: **greedy ka `j`-th box hamesha doosre split ke `j`-th box par ya usse pehle khatam hota hai.** Wo aage rehta hai, to uske boxes kabhi kam nahi hote.

Ise exchange ki tarah bhi keh sakte ho. Ek best split lo aur uska pehla box dekho. Agar wo greedy ke pehle box se baad me khatam hota hai, to greedy ka pehla cut `g1` safe hai, to hum wo cut best split me bina kuch tode jod sakte hain. Isse 1 box aur milta hai, jo "best" ke khilaaf hai. To best split ka pehla box greedy ka pehla box hai, aur wahi tark baaki row par dohraata hai.

**Jawab unique kyun hai.** Greedy saari safe positions par cut karta hai, aur koi bhi doosra split unka subset kaatta hai. Poore set se chhota subset kam boxes deta hai. To sabse zyada boxes wala split sirf wahi hai jo har safe cut leta hai, jo hum print karte hain. Isliye statement 1 jawab ka vaada kar sakta hai.

> **Note:** "Stays ahead" sahi auzaar hai jab greedy choices ka ek sequence banata hai aur tum greedy ki `j`-th choice ko kisi bhi doosre jawab ki `j`-th choice se compare kar sakte ho. Yahan choice hai "box `j` kahan khatam hota hai", aur greedy use hamesha pehle khatam karta hai.

**Complexity ke dabbe.** Brute force O(n^2) hai. Aur kya aazma sakte hain? Sorting order ko tod degi, jo poori problem hai. Boxes ki ginti par binary search ke paas walk se aasaan koi monotone check nahi. O(n) ka matlab 1 ya 2 passes, har letter par O(1) kaam, aur 26-slot ki `last` table theek yahi deti hai. O(n) se behtar nahi ho sakta, kyunki har letter padhna hi hai.

## Code likho

Agar upar ki table saaf hai, to code chhota hai. Pehle sanity checks:

- Kya doosra pass shuru hone se pehle `last` ek **poore** pehle pass me bhara gaya? Chalte-chalte bharne se letter ki pehli jagah milti hai, aakhri nahi.
- Kya `reach` `max` se update hota hai, `last[s[i]]` se overwrite nahi? Overwrite karna bhes badla hua galat greedy 1 hi hai.
- Kya box ka size `reach - start + 1` hai, 0-based positions ke liye `+ 1` ke saath?
- Kya har cut ke baad `start` `i + 1` par jaata hai?
- Kya ginti sizes se pehle, apni line par, print hoti hai?
- Kya 1 letter ki row `1` aur `1` print karti hai?

**Input padhne ke baare me.** Row me 1 line par `5 · 10^5` letters ho sakte hain. C++ me `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` ke saath `string` me `cin >> s` fast hai. Java me `In` class `BufferedReader` se poori line padhti hai aur `next()` use 1 token ki tarah lautata hai. Output me zyada se zyada 26 numbers hain, to printing yahan kabhi slow hissa nahi.

**Brute force ke saath test karo.** 5 se 10 letters ki random rows, sirf 2 ya 3 alag letters se, wala stress test dono galat greedy kuch hi koshishon me pakad leta hai: chhote alphabet se letters dohraate hain aur ek doosre ko kaatte hain, aur jaal wahin rehte hain. Saare 26 letters wali rows bahut aasaan hain, kyunki zyaadatar letters ek baar aate hain.

[[code-tabs]]

C++, Java aur Python code kadam-kadam milte hain: row padho, `last` bharo, phir `start` aur `reach` ke saath 1 walk. C version sizes ko 26 ke fixed array me rakhta hai, kyunki usse zyada boxes kabhi nahi ho sakte. JavaScript version `last` ke liye `Int32Array(26)` aur index ke liye `charCodeAt(i) - 97` use karta hai (97 `a` ka code hai).

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum dekhte hain ki box khula rehte `reach` kaise badhta hai, aur har box band karne wale cuts.

[[visual:village-boxes-dry-run]]

Pehle box me reach 2, 4, 4, 4, 4 chadhta hai aur walk 4 par cut karta hai. Phir `d` turant band hota hai, aur 2 letters `e` 7 par band hote hain. Output `3` aur `5 1 2` hai.

**Time complexity:** O(n). Pass 1 har letter ko ek baar chhoota hai, aur pass 2 har letter par O(1) kaam karta hai: ek `max`, ek compare, kabhi kabhi ek push. `n = 5 · 10^5` ke liye ye lagbhag `10^6` simple steps hain, jabki brute force ke lagbhag `1.25 · 10^11`.

**Space complexity:** string ke alawa O(1): `last` ke 26 numbers, 2 counters, aur zyada se zyada 26 sizes.

Dilchasp observations:

- **Running maximum hi poori chaal hai.** Har letter ek maang jodta hai "kam se kam yahan tak pahuncho", aur box tab khatam hai jab maangein poori hon. Wahi shakal jo `stepping-stones-reach-end` me "kitni door kood sakta hoon" ki hai.
- **Cut ka niyam local hai, proof global.** Hum har cut sirf ek prefix se tay karte hain, aur "stays ahead" proof dikhata hai ki aage ka koi letter pehle wale cut ko behtar nahi bana sakta.
- **Jawab chhota hai.** `n` kuch bhi ho, zyada se zyada 26 boxes. Ye dekhna batata hai ki C me fixed array kaafi hai.
- **Sabse zyada parts aur unique parts saath aate hain.** Greedy har allowed cut leta hai, to koi bhi doosra split uska subset hai. Bahut se greedy problems ke kai best jawab hote hain; is wale ka theek 1 hai.
- **Wahi 2 passes kisi bhi alphabet par chalte hain.** Letters ki jagah general values ke liye `last` ek hash map ban jaata hai aur walk wahi rehta hai.

Humne kaise test kiya:

- Brute force (har cut ko dono taraf ke letters compare karke check karna) ne har chhota test aur bade bhi check kiye.
- `abba`, `xyyxzz` aur "cross" tests sirf current letter khatam hone par cut karna pakadte hain.
- `abab` aur "trap" tests box ko uske pehle letter ke khatam hone par band karna pakadte hain.
- Row me 26 alag letters 1 ke 26 boxes dete hain; 1 letter `5 · 10^5` baar dohraaya 1 box deta hai.
- `5 · 10^5` letters ki rows O(n^2) rescan pakadti hain, jo das-das second chalta hai.

Aam galtiyan:

- Box ka har letter khatam hone ki jagah current letter khatam hone par cut karna.
- Box ko uske pehle letter ki aakhri jagah par khatam karna aur kabhi na badhaana.
- `last` bharna aur chalna ek hi loop me, to `last` me ab tak dekhi pehli jagah aati hai.
- `reach - start + 1` ki jagah `reach - start` print karna.
- Har letter ke liye baaki row dobara scan karna.

Is chapter ke related problems: `most-balanced-slices` (jab running balance kahe ki tukda poora hai tab cut karo, wahi "jaise hi safe ho cut karo" greedy, reach ki jagah counter ke saath), `stepping-stones-reach-end` (chalte hue sabse door reach rakho) aur `most-shows-one-hall` (activity selection, lesson ka core greedy, jahan sabse jaldi khatam hone wala jeet-ta hai).

Interview follow-ups:

- **Agar hume sabse kam boxes chahiye jisme har box zyada se zyada `m` letters ka ho?** Tab bhi sirf safe cuts allowed hain, aur tum unme se left se greedily chunte ho: sabse door wala safe cut lo jo box ko zyada se zyada `m` rakhe, ya batao ki ye mumkin nahi.
- **Agar row bahut lambi hai aur stream ki tarah aati hai?** End se pehle tum `last` nahi jaan sakte. Stream khatam hone ke baad bhi 2 passes se boxes nikaal sakte ho, ya har letter ki pehli aur aakhri position intervals ki tarah rakh kar unhe merge kar sakte ho.
- **Agar boxes khud print karne hon?** Har box ke liye `s.substr(start, size)` print karo; walk wahi rehta hai.
- **Intervals se kya rishta hai?** Har letter ek interval `[first[c], last[c]]` hai. Overlap karne wale intervals ek box me hone chahiye, to boxes overlap karte intervals ke merged groups hain. Sorted intervals merge karna wahi jawab deta hai; `reach` walk bina sort ka wahi merge hai, kyunki positions pehle se order me hain.

**Revision card:** 26 letters ke liye `last[c]`; `reach = max(reach, last[s[i]])` ke saath chalo; jab `i == reach` ho tab cut; O(n); greedy har safe position par cut karta hai, to aage rehta hai aur split unique hai; `abba` aur `abab` test karo.

**Box tabhi poora hai jab uske andar ki har maang poori ho: maangon ka running maximum rakho, aur jis pal walk usse mil jaaye, cut karo.**
