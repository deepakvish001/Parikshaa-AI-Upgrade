## Samasya

**`work(0) = 0` ke saath `work(n) = n + work(⌊n/2⌋) + work(⌊n/3⌋) + work(⌊n/6⌋)` ko exact nikaalo, `10^15` tak ke `n` ke liye. Seedha recursion lagbhag `3n` calls karta hai; hume aisa tareeka dhoondhna hai jo sirf kuch sau calls kare.**

```text
Input              Output
3                  15
6                  8
4                  1
1
```

`work(6) = 6 + work(3) + work(2) + work(1) = 6 + 5 + 3 + 1 = 15`. `work(4) = 4 + 3 + 1 + 0 = 8`. `work(1) = 1`.

## Samasya samjho

Seedha code par mat kudo. Recurrence hume diya gaya hai, to sahi function likhne me ek minute lagta hai. Poori samasya **cost** ke baare me hai: wo function kitni calls karta hai, kyun, aur bahut kam calls kaise karein. Lesson ka recursion tree theek isi ke liye hai.

> **Note:** Interview me jab koi recursive function "sahi par slow" ho, to uska recursion tree banao aur do sawaal poochho: isme kitne **nodes** hain, aur unme kitne **alag** arguments aate hain? Agar doosra number pehle se bahut chhota hai, to jawab yaad rakhna madad karega.

Statement ko uske **key parts** me todte hain:

- `n ≥ 1` sheets ka bundle apne level par **`n` minute** ka hai.
- Use **teen** bundles me baanta jaata hai: `⌊n/2⌋`, `⌊n/3⌋` aur `⌊n/6⌋` sheets. Bhaag **neeche round** hote hain.
- **0** sheets ke bundle ki koi cost nahi. Yahi akela base case hai.
- `work(n)` examiners ke poore tree ka **total** hai.
- `n` **`10^15`** ho sakta hai, aur **500** tak bundles hain.

Koi bhi logic se pehle, us function ka shape likhte hain jise hum bharenge:

```python
def work(n):
    # 0 for an empty bundle
    # otherwise n + work(n // 2) + work(n // 3) + work(n // 6)
    ...
```

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** `work(1) = 1 + work(0) + work(0) + work(0) = 1`. 1 sheet ka bundle bhi 1 minute ka hai.
- Kya do bundles ka size barabar ho sakta hai? **Haan**, aur ek tree ke andar wahi sizes baar-baar aate hain.
- `n` kitna bada hai? **`10^15` tak.** Ye 16 digit ka number hai.

### Output ke baare me sawaal

- `work(n)` kitna bada hai? `n = 10^15` ke liye ye `34324976959055921` hai, lagbhag `3.4 · 10^16`. Iske liye 64 bits chahiye. Ye **`2^53` se upar** bhi hai, to JavaScript me saadha `Number` aakhri digits kho deta hai.
- Kya jawab hamesha kam se kam `n` hai? **Haan**, akela root `n` ka hai.

### Recursion ke baare me sawaal

- Ye kitna gehra jaata hai? `⌊n/2⌋` wali shaakha har baar size aadha karti hai, to sabse gehre raaste me lagbhag `log2 n + 1` calls hain, `10^15` ke liye lagbhag 51. **Gehraai problem nahi hai.**
- Kul kitni calls? Yahi asli sawaal hai, aur hum use ginenge.
- Kya teen calls ka kram maayne rakhta hai? Value ke liye **nahi**: jod kram ki parwah nahi karta. Ye sirf badalta hai ki kaunse sizes pehle store hote hain.

### Tareeke ke baare me sawaal

- Kya hum neeche se upar ek table `work[0..n]` bhar sakte hain? **Nahi**: `10^15` cells. Hume sirf wahi sizes chhoone hain jo sach me aate hain.
- Kya hum koi closed formula use kar sakte hain? In floors ke liye koi seedha formula nahi hai. Hum exact value nikaalte hain.
- Kya queries ke beech jawab rakh sakte hain? **Haan.** Har `m` ke liye `work(m)` ek fixed number hai, chahe koi bhi poochhe.

Kaam ko apne shabdon me dobara kehte hain: **diye gaye recurrence ko bahut bade `n` ke liye exact nikaalo, jitni ho sake utni kam calls ke saath.**

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain, aur trees banaate hain.

```text
work(6)
├── work(3) = 3 + work(1) + work(1) + work(0) = 5
├── work(2) = 2 + work(1) + work(0) + work(0) = 3
└── work(1) = 1
work(6) = 6 + 5 + 3 + 1 = 15
```

**Kyun ye example?** Ye pehla sample hai, poora banane laayak chhota. Dekho ki is chhote tree me `work(1)` **chaar** baar aata hai (3 ke neeche do baar, 2 ke neeche ek baar, upar ek baar).

```text
work(7) = 7 + work(3) + work(2) + work(1) = 7 + 5 + 3 + 1 = 16
```

**Kyun ye example?** `3 + 2 + 1 = 6`, to 7 me se ek sheet "bach" jaati hai aur root ke neeche uski koi cost nahi. Neeche round karna maayne rakhta hai: `work(7)` `work(6)` se sirf ek zyada hai.

```text
work(12) = 12 + work(6) + work(4) + work(2)
         = 12 + 15 + 8 + 3 = 38
work(6) needs work(3), work(2), work(1)
work(4) needs work(2), work(1), work(0)
```

**Kyun ye example?** Do alag bachche, 6 aur 4, dono ko `work(2)` aur `work(1)` chahiye. Saajhe sizes **alag** shaakhaon ke beech bhi aate hain, sirf ek ke andar nahi.

Kuch observations:

- Bundle ka kaam **sirf uske size** par nirbhar hai. Ek hi size ke bundles wale do examiners apne neeche theek barabar kaam karte hain.
- Sizes bahut dohraate hain. 12 ke tree me 43 calls hain, par sirf 6 alag non-empty sizes: 12, 6, 4, 3, 2, 1.
- Teeno hisse milkar **zyada se zyada `n`** hain: `n/2 + n/3 + n/6 = n`. To tree ke kisi level par root se zyada sheets nahi hotin.

### Brute force

Brute force khud recurrence hai:

```python
def work(n):
    if n == 0:
        return 0
    return n + work(n // 2) + work(n // 3) + work(n // 6)
```

Ye sahi hai; ye bilkul definition hai. Ye kitni calls karta hai? Maan lo `C(n)` size `n` ke liye calls ki ginti hai. Tab `C(0) = 1` aur `C(n) = 1 + C(n/2) + C(n/3) + C(n/6)`. `n = 6` ke liye hum haath se gin sakte hain. `C(1) = 1 + 3 · C(0) = 4`: call khud aur teen khaali calls. `C(2) = 1 + C(1) + C(0) + C(0) = 7`. `C(3) = 1 + C(1) + C(1) + C(0) = 10`. To `C(6) = 1 + C(3) + C(2) + C(1) = 1 + 10 + 7 + 4 = 22` calls, ek aisi value nikaalne ke liye jo sirf chaar alag sizes se bani hai. Bade `n` ke liye, naap kar dekhte hain:

```text
n            calls C(n)          different non-empty sizes
12           43                  6
1000         3097                28
100000       310840              75
1000000      3011701             107
10^9         3106415839          241
10^15        about 3 · 10^15     692
```

Calls **`3n`** ki tarah badhti hain. Kyun? Size `m ≥ 1` ki har call ke teen bachche hain jinke sizes milkar zyada se zyada `m` hain, to har level ke sizes milkar zyada se zyada `n` hain, aur kul size `S` wale level ke neeche lagbhag `S` calls size 1 ki hoti hain, jinme se har ek size 0 ki 3 calls karti hai. Tree ka zyadatar hissa chhote bundles hain. `n = 10^15` ke liye ye lagbhag `3 · 10^15` calls hain: hazaaron saal.

Par aakhri column dekho. **Alag** sizes ki ginti chhoti hai: `10^15` ke liye bhi 700 se kam. Brute force `work(1)` lagbhag `10^15` baar nikaalta hai, aur har baar wahi jawab paata hai.

### Optimal

To har jawab pehli baar nikaalte hi yaad rakho. Ise **memoization** kehte hain:

```python
memo = {0: 0}

def work(n):
    if n in memo:
        return memo[n]
    res = n + work(n // 2) + work(n // 3) + work(n // 6)
    memo[n] = res
    return res
```

Ab har size **ek baar** nikalta hai. Uske baad us size ki koi bhi call turant map se lautti hai. Kul kaam lagbhag "alag sizes ki ginti × 3 lookups" hai.

Alag sizes itne kam kyun hain? Neeche round karne ke baare me ye mukhya sach hai:

```text
⌊ ⌊n / a⌋ / b ⌋ = ⌊ n / (a·b) ⌋        for whole numbers n, a, b ≥ 1
```

Neeche round karte hue do baar bhaag dena guna se ek baar bhaag dene jaisa hai. To 2, 3 aur 6 se bhaag ke kisi bhi raaste ke ant me bundle ka size kisi `i, j` ke liye `⌊n / (2^i · 3^j)⌋` hai (6 bas ek 2 aur ek 3 hai). `2^i ≤ n` aur `3^j ≤ n` ke saath zyada se zyada lagbhag `50 × 32` jode `(i, j)` hain, aur sirf wahi jinme `2^i · 3^j ≤ n` ho non-zero size dete hain: unme se lagbhag aadhe. 692 yahin se aata hai.

`n = 100` ke ek raaste par is sach ko jaancho:

```text
100 -> ⌊100/2⌋ = 50 -> ⌊50/3⌋ = 16          and   ⌊100/6⌋ = 16
100 -> ⌊100/3⌋ = 33 -> ⌊33/2⌋ = 16          (the same 16 again)
```

Teen alag raaste, ek size. Seedhe recursion me har raasta `work(16)` phir se nikaalta hai; memo ke saath wo ek baar nikalta hai.

`n = 100` ke saare non-empty sizes ki list ye rahi: `100, 50, 33, 25, 16, 12, 11, 8, 6, 5, 4, 3, 2, 1`. Chaudah sizes, seedhe recursion ki 289 calls ke saamne. Har ek `⌊100 / (2^i · 3^j)⌋` hai: jaise `11 = ⌊100 / 9⌋` aur `8 = ⌊100 / 12⌋`.

Rounding wala sach sahi kyun hai? `n = q · a + r` likho jahan `0 ≤ r < a`, to `⌊n/a⌋ = q`. Phir `q = p · b + s` likho jahan `0 ≤ s < b`, to `⌊q/b⌋ = p`. Ab `n = p · ab + (s · a + r)`, aur remainder `s · a + r` zyada se zyada `(b - 1) · a + (a - 1) = ab - 1` hai, jo `ab` se kam hai. To `⌊n / ab⌋ = p` bhi. Do baar neeche round karna ek baar round karne se zyada kabhi nahi khota.

Pehle sample par memo wale version ko haath se chalate hain, pehle bundle se. Har **nayi** value us pal likhte hain jab wo store hoti hai:

```text
bundle 6:   work(6) calls work(3)
              work(3) calls work(1)
                work(1) = 1 + 0 + 0 + 0 = 1          stored
              work(3) = 3 + 1 + 1 + 0 = 5            stored (work(1) from memory)
            work(6) calls work(2)
              work(2) = 2 + 1 + 0 + 0 = 3            stored
            work(6) = 6 + 5 + 3 + 1 = 15             stored, answer 15
bundle 4:   work(4) = 4 + work(2) + work(1) + work(0) = 4 + 3 + 1 + 0 = 8   stored, answer 8
bundle 1:   work(1) is in memory                     answer 1
```

Kul paanch values store hoti hain, aur jawab `15 8 1` hain. Dekho ki bundle 4 ne bundle 6 se `work(2)` aur `work(1)` dobara use kiye: memo saari queries me saajha hai, kyunki `work(m)` kabhi is par nirbhar nahi ki kis query ne poochha.

Aur doosre sample ka beech wala bundle, 12, agar wo pehle poochha jaata:

```text
work(12) = 12 + work(6) + work(4) + work(2)
work(6)  = 6 + work(3) + work(2) + work(1) = 6 + 5 + 3 + 1 = 15
work(4)  = 4 + work(2) + work(1) + work(0) = 4 + 3 + 1 + 0 = 8
work(12) = 12 + 15 + 8 + 3 = 38
```

Chhe stored values (12, 6, 4, 3, 2, 1), seedhe recursion ki 43 calls ke saamne. Ye farak tezi se badhta hai: `n = 1000` ke liye 3097 calls ke saamne 28 values, aur `n = 10^15` ke liye lagbhag teen hazaar million million calls ke saamne 692 values. Input jitna bada, memo utna zyada bachaata hai, aur utna hi zaroori hai.

Ab lesson ki tarah recursion tree se `work(n)` ki **value** samjhte hain. Level 0 par `n` sheets ka ek bundle hai. Level 1 par `n/2`, `n/3`, `n/6` sheets ke bundles hain: milkar zyada se zyada `n`. Level 2 par nau bundles hain, milkar phir zyada se zyada `n`, kyunki har parent zyada se zyada apna size neeche deta hai. To **har level zyada se zyada `n` minute ka hai**. Sabse gehra raasta har baar aadha hota hai, to lagbhag `log2 n + 1` levels hain. Isliye:

```text
work(n) ≤ n · (log2 n + 1)
```

`n = 12` par level dar level jaancho, jahan hum har bundle ki list bana sakte hain:

```text
level 0:  12                         sheets 12
level 1:  6, 4, 2                    sheets 12
level 2:  3, 2, 1 | 2, 1, 0 | 1, 0, 0     sheets 10
level 3:  1, 1, 0 | 1, 0, 0 | 1, 0, 0 | 1, 0, 0 | (0s)   sheets 4
level 4:  only 0s                    sheets 0
total:    12 + 12 + 10 + 4 = 38 = work(12)
```

Pehle do level poore hain, phir levels patle hote jaate hain kyunki rounding sheets girati hai aur chhoti shaakhaayein 0 tak pahunchti hain. Levels ka jod theek `work(12)` hai, kyunki `work` har bundle ka size ek baar jodta hai. Ye recursion tree ko sirf tasveer nahi, **calculator** ki tarah use karna hai.

`n = 10^15` ke liye wo seema lagbhag `5.1 · 10^16` hai; asli value `3.4 · 10^16` hai. Ye chhoti hai kyunki `⌊n/3⌋` aur `⌊n/6⌋` shaakhaayein `⌊n/2⌋` shaakha se pehle khatam ho jaati hain, to gehre levels sirf aadhe-adhoore bhare hain. Ye master theorem ki "har level barabar kaam karta hai" wali kahani hai, `O(n log n)`, jabki teeno bachchon ke sizes alag hain. Master theorem khud lagu nahi hota (use barabar sizes chahiye), par recursion tree wali daleel waise hi chalti hai.

### Top-down ya bottom-up?

Yahan memoization **top-down** hai: hum `n` se shuru karte hain aur sirf wahi sizes dekhte hain jo `n` ko sach me chahiye. Aam vikalp, neeche se upar ek table jo `work[1]`, `work[2]`, ..., `work[n]` kram se bhare, 1 se `n` tak har size nikaalta, `10^15` sizes, lagbhag sab bekaar. Hash map ke saath top-down sahi aujaar hai jab zaroori sizes **bikhre** hon: ginti me kam, value me door-door. Bottom-up sahi aujaar hai jab lagbhag har chhota size chahiye ho, jaise kai dynamic programming problems me jo tum aage dekhoge.

Ek aur chunaav hai: saari queries ke liye ek memo, ya har query ke liye naya memo. Dono sahi hain. Saajha memo tab tez hai jab queries sizes share karein (kuch hidden tests wahi kuch `n` dohraate hain), aur yahan ye kabhi lagbhag `500 × 692` entries se zyada nahi badhta. Har query ka naya memo samajhne me aasaan hai aur ek samay me kam memory leta hai. **Galat** hai `work` ke andar banaya gaya memo: har call ko khaali map milta aur wo kuch yaad nahi rakhta.

Ek galat mod dekhne laayak hai: "1 sheet ka bundle baanta nahi ja sakta, to wo 0 kaam wala base case hai".

```python
def work(n):
    if n <= 1:
        return 0
    ...
```

Ye swaabhaavik lagta hai, kyunki 1 sheet ka bundle kaam ke tree ka leaf hai. Par statement kehta hai ki `n ≥ 1` sheets ka har bundle `n` minute ka hai. Is base case ke saath `work(1)` 1 ki jagah 0 hai, `work(3)` 5 ki jagah 3, aur `work(6)` 15 ki jagah 11. **Seekh: base case wahi hai jo recurrence kehta hai, wo nahi jahan tree "khatam dikhta" hai. Base case par bharosa karne se pehle sabse chhote inputs haath se jaancho.**

> **Note:** Value `n` lagbhag `3 · 10^14` par hi `2^53 ≈ 9 · 10^15` paar kar sakti hai. C++ aur Java me 64-bit integer kaafi hai. JavaScript me `Number` aisi values ko chupchaap round karta hai, to jod `BigInt` me hone chahiye; sizes `n` khud `2^53` se neeche rehte hain aur map me `Number` keys reh sakte hain.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya akela base case `n == 0` hai jo 0 lautata hai? Haan; `work(1)` 1 hona chahiye.
- Kya hum teen calls karne se **pehle** memo dekhte hain, aur nikaalne ke **baad** store karte hain? Haan.
- Kya memo saari queries me **saajha** hai? Haan; ye global map hai, kabhi saaf nahi hota.
- Kya values 64-bit (`long long`, `long`; JavaScript me `BigInt`) hain? Haan.
- Kya recursion ki gehraai surakshit hai? Zyada se zyada lagbhag 51 frames, har jagah theek. Java ko yahan bade stack wale extra thread ki zaroorat nahi, aur Python ki default limit 1000 pehle se kaafi hai; reference aadat ke taur par use phir bhi badhata hai.
- C me built-in map nahi hai, to reference `2^20` slots ki chhoti open-addressing hash table use karta hai; zyada se zyada lagbhag `500 × 692 ≈ 350000` sizes kabhi store hote hain, to wo kabhi nahi bharti.

Har language me memo kitni memory leta hai? C++ me `unordered_map<long long, long long>` ki ek entry kuch darjan bytes ki hai; 350000 entries lagbhag 15 MB hain. Java ka `HashMap<Long, Long>` dono numbers ko box karta hai aur lagbhag do guna bhaari hai, phir bhi 256 MB se bahut neeche. Python ka ints wala dict milta-julta hai. C reference `2^20` numbers ke do saadhe arrays rakhta hai, 16 MB, aur linear probe karta hai; wo khaali slot teen recursive calls ke **baad** dhoondhta hai, kyunki un calls ne wo slot bhar diya ho sakta hai jo usne pehle dekha tha. JavaScript `Number` keys aur `BigInt` values wala `Map` use karta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam calls ginne, ye dekhne ki alag sizes kitne kam hain, aur rounding ke ek sach se ye saabit karne me tha. Memo brute force me teen lines jodta hai; wo teen lines running time ko hazaaron saal se milliseconds tak le aati hain.

## Jaancho aur seekho

Pehle sample par code ko chalte dekho: har frame ya to store hoti nayi value hai ya print hota jawab. Bundle 4 sirf ek nayi value store karta hai, aur bundle 1 koi nahi.

[[visual:bundle-dry-run]]

Tasveer me dekho ki bundle 6 ke frames 1, 3, 2, 6 ke kram me aate hain: value tabhi store hoti hai jab uske teeno bachche pata hon, to sabse chhote sizes pehle store hote hain. Yahi har recursion ka "nateeje upar wapas aate hain" wala aadha hissa hai.

### Time complexity kya hai?

Har alag size teen map lookups ke saath ek baar nikalta hai. Size `n` ke ek bundle ke liye zyada se zyada `D ≈ log2 n · log3 n / 2` sizes hain, `10^15` ke liye lagbhag 700. Time complexity worst case me `O(t · D)` map operations hai, 500 bundles ke liye lagbhag `3.5 · 10^5` stored values aur `10^6` lookups, aur jab bundles sizes share karein to kam. Seedha recursion har bundle par `O(n)` calls hai, lagbhag `3 · 10^15`.

### Space complexity kya hai?

Memo ke liye `O(t · D)`, zyada se zyada kuch lakh entries, aur call stack ke liye `O(log n)`.

### "Lagbhag 3n" calls kyun, dhyaan se

Dekhte hain ki seedhe recursion ka `3n` kahan se aata hai. Size `m ≥ 1` ki har call theek teen calls karti hai. Size 0 ki call koi nahi karti. To agar tree me size kam se kam 1 wali `L` calls hain, to kul `3L` bachche hain, aur sab milakar `3L + 1` calls (root ka koi parent nahi). Size kam se kam 1 wali kitni calls hain? Har aisi call apne level par parent ke bundle ki kam se kam ek sheet "khatam" karti hai, aur har level par zyada se zyada `n` sheets hain, to non-empty calls ki ginti saare levels ke kul size ke kareeb hai, mote taur par `n` (`10^15` ke liye exact ginti lagbhag `0.99 · 10^15` hai). To `C(n) ≈ 3n + 1`. Upar ki table sahmat hai: `C(10^6) = 3011701`.

### Ginti se ek jaanch

Dono ginti ek chhote experiment se pakki kar sakte ho. `n = 10, 100, ..., 10^6` ke liye global counter ke saath seedha recursion chalao: counter har das guna par das guna badhta hai, lagbhag `3n`. Phir memo wala version chalao aur map ka size print karo: wo har das guna par sirf kuch darjan badhta hai. Ek `n` ki tarah badhta hai, doosra `log^2 n` ki tarah.

### Memo ek amortized daleel ki tarah

Memo wale version ka apna amortized rang hai. Ek akeli call `work(m)` phir bhi mehengi ho sakti hai: kisi size ki **pehli** call teen aur calls chalaati hai, jo aur chala sakti hain. Par har size ye keemat sirf ek baar deta hai. Us size ki baad ki saari calls ek map lookup ki hain. To, bilkul aggregate method ki tarah, hum **total** ko seemit karte hain: zyada se zyada `D` "pehli" calls, har ek teen lookups aur ek store ke saath, plus turant lautne wale lookups, zyada se zyada `3D`. Total `O(D)` hai, calls ka kram chahe jo ho aur chahe kitni queries sizes share karein. Mehenge pal un sizes se chukaaye jaate hain jo phir khatam ho jaate hain.

### Kaunsa test kaunsi galti pakadta hai

- **Memo nahi**: tez language me lagbhag `10^7` se upar `n` wala koi bhi test, aur saare bade tests. Chhote tests pass ho jaate hain, isliye hidden tests me `10^15` ke paas bahut bundles hain.
- **Base case `n <= 1`**: har sample; akela `work(1)` galat hai.
- **`int` values**: lagbhag `10^8` se upar koi bhi `n`, jahan `work(n)` `2147483647` paar karta hai; ek anti test jaan-boojhkar `10^9` tak ke `n` use karta hai.
- **JavaScript me `Number` jod**: sirf lagbhag `3 · 10^14` se upar ke `n`, to `10^15` ke paas wale random large tests ise pakadte hain, par koi chhota test nahi.

Isiliye test plan galti dar galti banaaya jaata hai: random chhote tests logic ki galtiyan pakadte hain, aur sirf nishaane wale bade tests overflow aur speed ki galtiyan.

### Dilchasp observations

- `work(n)` `n · ln n / 1.01` ke kareeb hai. `1.01` ek chhota constant hai jo is baat se aata hai ki teen hisse `n` ko kaise baantte hain (`1/2`, `1/3`, `1/6`). Tumhe iski zaroorat nahi, par ye samjhata hai ki `work(10^15) / 10^15 ≈ 34.3 ≈ ln(10^15) = 34.5` kyun hai.
- `work` **dheere aur saaf** badhta hai: `work(7) = work(6) + 1`, kyunki extra sheet root par bach jaati hai.
- 6 ki powers upar koi sheet nahi khotin: `36 → 18 + 12 + 6 = 36`.
- Seedhe tree ki aadhi se zyada calls size 0 ki calls hain, khaali bundles. Minuton me unki koi cost nahi, par har ek phir bhi ek function call hai. Seedha recursion aksar apna zyadatar time un calls par lagaata hai jo koi asli kaam nahi kartin.
- Memo ka size sirf is par nirbhar hai ki kitne alag `⌊n / (2^i · 3^j)⌋` hain, is par nahi ki `n` kitna bada hai. `n` ko double karna zyada se zyada kuch darjan naye sizes jodta hai.

### Aam galtiyan

- `n <= 1` par 0 lautane wala base case: har jawab chhota.
- Har query par saaf hone wala memo: phir bhi sahi, bas jab queries sizes share karein to slow. `work` ke andar bana memo (har call ka naya map): wo kuch yaad nahi rakhta, aur program brute force jitna slow hai.
- C++ ya Java me `int` values: lagbhag `10^8` ke `n` se overflow.
- JavaScript me `Number` jod: `2^53` se upar galat aakhri digits.
- `n + 1` size ka array memo: `10^15` cells kisi memory me nahi aate.
- `⌊n/6⌋` ko floating point me `n/2/3` se nikaalna: sirf kismat se sahi; integer division lo.

### Apna code kaise test karo

1 se 3000 tak har `n` ke liye seedhe recursion se milao (chhote `n` ke liye wo tez hai). Phir kuch bade values jaancho jin par bharosa kar sakte ho: `work(10^15) = 34324976959055921` aur `work(10^9) = 20754919389`. Ant me `10^15` ke paas 500 bundles time karo; ek second ke hisse me khatam hona chahiye. Agar nahi hota, to har query ke baad apne memo ka size print karo: agar wo hazaaron se badhta rahe, to koi size map me nahi mil raha (jaise, key ek type me store hui aur doosre type me dhoondhi gayi).

### Hamare tests kaunse edge cases jaanchte hain

`n = 1, 2, 3, 4, 5`, 6 ki powers (koi bachat nahi), `n = 6k + 5` (sabse zyada bachat), wahi `n` kai baar, `2^16` aur `3^10`, sabse bada `n = 10^15` aur uske padosi, `2^49` aur `3^31`, aur random, logarithmic aur lagbhag-maximum sizes ke 500 bundles.

### Interview follow-ups

- "Minuton ki jagah examiners gino." Wahi memo `count(m) = 1 + count(m/2) + count(m/3) + count(m/6)`, `count(0) = 1` ke saath; ye lagbhag `3n` hai, to isko bhi 64 bits chahiye.
- "Baantna `⌊n/2⌋, ⌊n/3⌋, ⌊n/4⌋` ho to?" Ab `1/2 + 1/3 + 1/4 > 1`: har level apne upar wale se **zyada** sheets rakhta hai, to leaves jeetti hain aur `work(n)` `n log n` se tez badhta hai. Memo ki chaal phir bhi chalti hai, kyunki sizes ab bhi `⌊n / (2^i 3^j 4^k)⌋` hain.
- "Bottom-up kyun nahi, 1 se `n` tak table bharkar?" Table ko `10^15` cells chahiye. Map ke saath top-down sirf zaroori sizes dekhta hai.
- "Agar hisse `⌈n/2⌉` hon to?" Ceilings utni saaf tarah nahi judte, par sizes phir bhi kam rehte hain: wo floor walon se 1 ke andar hain, to memo zyada se zyada kuch guna bada hota hai.
- "Wo sabse gehra level lautao jisme abhi bhi non-empty bundle ho." Ye 0 tak pahunchne se pehle bhaagon ki sabse lambi chain hai, hamesha `⌊n/2⌋` ke zariye: non-empty bundles ke `⌊log2 n⌋ + 1` levels.
- "Ise parallel kaise karoge?" Teen subtrees swatantra hain, par sizes share karte hain; saajhe memo ke saath thread-safe map chahiye, ya kuch sau sizes ko badhti value ke kram me nikaalo, sirf unhi sizes par bottom-up.

**Reflection: yahan recursion tree do kahaniyaan sunata hai. Uska size, lagbhag `3n` nodes, kehta hai ki seedha recursion bekaar hai; uski saamagri, 700 se kam alag sizes, kehti hai ki lagbhag har node kisi doosre ko dohraata hai. Memoization doosri kahani ko running time bana deta hai, aur usi tree ka level dar level jod ek bhi value nikaalne se pehle bata deta hai ki jawab lagbhag `n log n` hai.**
