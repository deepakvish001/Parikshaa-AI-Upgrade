## Samasya

**Raju cups ka ek pyramid banata hai. Layer `k` ek triangle hai jiski rows me 1, 2, ..., `k` cups hain. Layers 1 se `n` tak ke kul cups print karo.**

```
Input:
3

Output:
10
```

Layer 1 me 1 cup hai. Layer 2 me 1 + 2 = 3 cups hain. Layer 3 me 1 + 2 + 3 = 6 cups hain. Sab milakar 1 + 3 + 6 = 10 cups.

Is samasya ke 3 sahi hal hain jinki 3 speeds bahut alag hain: double loop, single loop aur formula. Isme size ka jaal bhi hai: `n = 2 · 10^6` ke liye jawab 10^18 se upar hai. Hum saari 3 speeds dekhenge, formula prove karenge, aur phir use bina overflow ke kisi khatre ke nikaalenge.

## Samasya samjho

Turant hal par mat koodo. Pehle statement dheere padho aur sawaal poochho; isse chhoti galti ka mauka kam hota hai.

> **Note:** Koi bhi code likhne se pehle jawab ke size ka andaaza lagao. Yahan mota andaaza kaafi hai: lagbhag `n` layers, har ek me lagbhag `n^2 / 2` tak cups, to total `n^3 / 2` se kahin neeche hai. `n = 2 · 10^6` ke liye ye pehle hi kehta hai "lagbhag 10^18", jo 32-bit `int` ko turant bahar kar deta hai.

Statement ko tod kar dekho:

- **Layer `k` me 1 + 2 + ... + `k` cups hain.** Ye `k`-th triangular number hai. Ye `k(k + 1) / 2` ke barabar hai.
- **Hum layers 1 se `n` tak jodte hain.** To jawab hai T(1) + T(2) + ... + T(n), jahan T(k) = `k(k + 1) / 2`.
- **Ek number andar, ek number bahar.** Na queries hain na list.

Hal pata nahi, par dhaancha pata hai:

```
answer = sum over k = 1..n of (1 + 2 + ... + k)
```

### Input ke sawaal

- `n` kitna bada ho sakta hai? **2 · 10^6 tak.** `n` khud `int` me aata hai.
- Jawab kitna bada ho sakta hai? **Lagbhag 1.33 · 10^18.** Iske liye C++ me `long long` aur Java me `long` chahiye. Signed 64-bit type 2^63 − 1 tak rakhta hai, lagbhag 9.22 · 10^18, isliye ye aata hai. JavaScript me jawab `n = 378077` se 2^53 paar karta hai, isliye `BigInt` chahiye.
- Kya `n` kabhi 0 hota hai? **Nahi.** Ye kam se kam 1 hai, aur jawab kam se kam 1 hai.
- Kya har test me 1 `n` hai? **Haan.** To time limit 1 calculation ke liye hai.

## Hal tak pahuncho

Chalo kuch examples haath se karte hain.

**Example 1:** `n = 1` → 1 cup.

**Kyun ye example?** Ye sabse chhota input hai. Har formula ko yahan 1 dena chahiye. Ek layer se chooke formula ke liye ye jaldi wala check hai.

**Example 2:** `n = 2` → 4 cups (1 + 3).

**Kyun ye example?** Ye pehla case hai jahan 2 layers judti hain. Ye abhi bhi itna chhota hai ki draw kar sako.

**Example 3:** `n = 3` → 10 cups (1 + 3 + 6).

**Kyun ye example?** Ye pehla sample hai. 3 layers ko ek ke upar ek draw karo: neeche 6 cups, unke upar 3, sabse upar 1. Ye asli pyramid jaisa dikhta hai.

**Example 4:** `n = 4` → 20 cups (1 + 3 + 6 + 10).

**Kyun ye example?** Yahi example laaparwaah division ko todta hai, jaise hum dekhenge. Ise yaad rakho.

**Example 5:** `n = 10` → 220 cups.

**Kyun ye example?** Layers hain 1, 3, 6, 10, 15, 21, 28, 36, 45, 55, aur inka sum 220 hai. Ye itna bada hai ki tum ise haath se do baar nahi jodna chahoge, aur isiliye formula kaam aata hai.

### Brute force

Har layer ki har row ka har cup gino:

```
total = 0
for k = 1 to n:
    for row = 1 to k:
        total += row
```

Ye saaf taur par sahi hai. Andar wali line kitni baar chalti hai? Layer `k` ke liye ye `k` baar chalti hai. Kul milakar ye 1 + 2 + ... + n = `n(n + 1) / 2` baar chalti hai. `n = 2 · 10^6` ke liye ye lagbhag 2 · 10^12 jod hain. Lagbhag 10^8 saadhe steps prati second par ye lagbhag 20000 seconds hai, 5 ghante se zyada. Brute force O(n^2) hai, aur ye TLE deta hai.

### Better: one loop

Andar wala loop har layer ke liye 1 + 2 + ... + k shuru se dobara nikaalta hai. Par layer `k` bas layer `k − 1` plus `k` aur cups hai. To abhi wali layer ka size ek variable me rakho:

```
layer = 0
total = 0
for k = 1 to n:
    layer += k        // now layer = 1 + 2 + ... + k
    total += layer
```

Chalo `n = 4` ke liye trace karte hain:

| k | layer | total |
|---|---|---|
| 1 | 1 | 1 |
| 2 | 3 | 4 |
| 3 | 6 | 10 |
| 4 | 10 | 20 |

`layer` column triangle numbers hai, aur `total` column `n` = 1 se 4 tak ke hamare jawab. Ab har layer ka kharcha 2 jod hai. Ye 2 · 2 · 10^6 = 4 · 10^6 steps hain, kuch milliseconds. Ye O(n) hal is samasya ke liye kaafi tez hai. Ye ek achhi aadat bhi hai: jab andar wala loop koi aisi cheez dobara nikaale jo bas thodi badalti hai, to use aage le chalo.

> **Note:** `layer` aur `total` dono 64-bit hone chahiye. Akela `layer` hi `k = 2 · 10^6` par lagbhag 2 · 10^12 tak pahunchta hai, jo 2^31 − 1 se pehle hi bahut upar hai.

To aage kyun jaayein? Kyunki formula O(1) hai, ye har us `n` ke liye chalta hai jiska jawab aata ho, aur use nikaalna sums ki ek kaam ki trick dikhata hai.

### Optimal

**Pattern dhoondho.** Ye rahe `n` = 1 se 5 tak ke totals, aur wahi numbers 6 se guna karke:

| n | total | 6 · total | n(n + 1)(n + 2) |
|---|---|---|---|
| 1 | 1 | 6 | 1 · 2 · 3 = 6 |
| 2 | 4 | 24 | 2 · 3 · 4 = 24 |
| 3 | 10 | 60 | 3 · 4 · 5 = 60 |
| 4 | 20 | 120 | 4 · 5 · 6 = 120 |
| 5 | 35 | 210 | 5 · 6 · 7 = 210 |

Aakhri 2 columns barabar hain. To aisa lagta hai:

`total(n) = n(n + 1)(n + 2) / 6`

**Prove karo.** 5 rows ka pattern ek andaaza hai, proof nahi. Chalo induction se har `n` ke liye prove karte hain.

- `n = 1` ke liye: 1 · 2 · 3 / 6 = 1. Sahi.
- Maan lo ye `n − 1` ke liye sach hai, yaani total(n − 1) = (n − 1)n(n + 1) / 6. Layer `n` jodne se milta hai:

total(n) = (n − 1)n(n + 1) / 6 + n(n + 1) / 2

Doosre hisse ko neeche 6 ke saath likho: n(n + 1) / 2 = 3n(n + 1) / 6. Ab dono hisson me factor n(n + 1) / 6 hai:

total(n) = n(n + 1) · ((n − 1) + 3) / 6 = n(n + 1)(n + 2) / 6.

Yahi `n` ka formula hai. To ye har `n ≥ 1` ke liye sach hai. Ise `n = 10` par jaancho: 10 · 11 · 12 / 6 = 1320 / 6 = 220. Ye Example 5 se milta hai.

**Doosra proof, gin kar.** Positions ko 1 se n + 2 tak number do aur 3 alag positions chuno, a < b < c. Kitne tareeke hain? Sabse badi, `c`, ke hisaab se gino. Agar `c = k + 2`, to `a` aur `b` 1 se k + 1 tak ke 2 alag numbers hain, aur unhe chunne ke (k + 1)k / 2 tareeke hain. Ye theek T(k) hai, layer `k` ke cups. To layers 1 se `n` tak jodna n + 2 me se 3 positions chunne ke saare tareeke ginta hai, jo (n + 2)(n + 1)n / 6 hai. Isse ye bhi dikhta hai ki 6 se division hamesha exact kyun hai: nateeja kuch ginta hai, isliye wo poora number hi hoga.

**Ye kitna bada hota hai?** `n = 2 · 10^6` par product hai 2000000 · 2000001 · 2000002 = 8000012000004000000. Signed 64-bit type ki seema 2^63 − 1 = 9223372036854775807 hai. To product aata hai, lagbhag 1.2 · 10^18 ki jagah bachakar. Phir 6 se divide karne par 1333335333334000000 milta hai.

Wo jagah jitni dikhti hai usse kam hai. Product sirf `n = 2097151` tak aata hai. Agar limit 2 · 10^6 ki jagah 2.1 · 10^6 hoti, to seedha product overflow ho jaata, bhale hi aakhri jawab aaraam se aa jaata. Achha hal is kismat par nirbhar nahi hona chahiye.

**Idea: guna se pehle divide karo.** Agar hum jaldi divide karein, to numbers chhote rehte hain. Par hume aise divide karna hai jo exact ho.

Ye raha lalchane wala tareeka. "n(n + 1) hamesha even hai, to ise abhi 6 se divide kar do, phir n + 2 se guna karo."

**Lekin ye galat jawab deta hai!** `n = 4` lo. Tab n(n + 1) = 20, aur integer division me 20 / 6 hai 3, kyunki remainder 2 phenk diya jaata hai. Phir 3 · 6 = 18. Sahi jawab 20 hai. Dikkat ye hai ki n(n + 1) hamesha 2 ka multiple hai, par 3 ka multiple sirf tab jab `n` ya `n + 1` ho. `n = 4` ke liye 3 ka multiple `n + 2 = 6` hai, aur humne uske product me judne se pehle hi divide kar diya.

> **Note:** Integers ke saath `a / b * c` aur `a * c / b` same nahi hain jab `b`, `a` ko divide na kare. Division remainder phenk deta hai, aur baad ka guna use wapas nahi la sakta. Kisi number ko `b` se tabhi divide karo jab tumhe pata ho ki wo `b` ka multiple hai.

**Surakshit tareeka.** 3 factors `n`, `n + 1`, `n + 2` dekho. Ye lagatar 3 numbers hain, isliye:

- Inme se theek 1, 3 ka multiple hai.
- Inme se kam se kam 1 even hai.

To hum 3 ke multiple ko 3 se divide karte hain. Phir ek even factor ko 2 se divide karte hain. Kya pehle division ke baad bhi koi even factor bacha hai? Haan. Agar 3 ka multiple odd tha, to wo even wala nahi tha, isliye even wala chhua hi nahi gaya. Agar 3 ka multiple even tha, to wo 6 ka multiple tha, aur use 3 se divide karne par even number bachta hai. Dono tarah ek even factor bachta hai. Dono divisions exact hain, isliye 3 naye factors ka product theek jawab hai.

Chalo try karte hain:

- `n = 3`: factors 3, 4, 5. 3, 3 ka multiple hai aur 1 ban jaata hai. 4 even hai aur 2 ban jaata hai. Product 1 · 2 · 5 = 10. Sahi.
- `n = 4`: factors 4, 5, 6. 6, 3 ka multiple hai aur 2 ban jaata hai. 4 even hai aur 2 ban jaata hai. Product 2 · 5 · 2 = 20. Sahi, jahan laaparwaah tareeke ne 18 diya tha.
- `n = 10`: factors 10, 11, 12. 12, 3 ka multiple hai aur 4 ban jaata hai. 10 even hai aur 5 ban jaata hai. Product 5 · 11 · 4 = 220. Sahi.

Ab sabse badi value jo hum kabhi nikaalte hain wo khud jawab hai, lagbhag 1.33 · 10^18. Yahi code 3810777 tak ke har `n` ke liye chalta hai, jahan jawab khud 64 bits me aana band ho jaata hai.

**`int` ka jaal.** C++ aur Java me `n * (n + 1) * (n + 2)` ka type `n` se aata hai, us variable se nahi jisme tum use rakhte ho. Agar `n` ek `int` hai, to poora product 32 bits me nikalta hai aur `n = 1290` se overflow hota hai. `long long total = n * (n + 1) * (n + 2) / 6;` likhne se madad nahi milti: value rakhne se pehle hi overflow ho chuka hai. `n` ko `long long` (C++) ya `long` (Java) me padho, ya product ki shuruaat me `1LL * n` (C++) ya `1L * n` (Java) likho.

## Code likho

Agar formula aur surakshit division saaf hain, to ye hissa aasaan hai. Pehle sanity checks:

- Kya `n` ek **64-bit** variable hai, taaki har product 64 bits me ho?
- Kya guna karne se **pehle** 3 ka multiple 3 se, aur ek even factor 2 se divide hua?
- Kya jawab 64-bit number ki tarah print hota hai (C me `%lld`, Java me `long`)?
- JavaScript me kya `n` aur nateeja `BigInt` hain? 2^53 se upar `Number` har integer nahi rakh sakta.
- Kya `n = 1` 1 deta hai aur `n = 4` 20?

[[code-tabs]]

Code me do chhoti baatein. Factors 3 ki ek chhoti array me rakhe gaye hain, isliye wahi 2 loops 3 ka multiple aur even factor dhoondh lete hain, wo kisi bhi position par hon. Aur JavaScript version seedha `BigInt` ke saath `n(n + 1)(n + 2) / 6n` nikaalta hai: `BigInt` kabhi overflow nahi hota, aur yahan uska division exact hai kyunki product hamesha 6 ka multiple hai.

## Jaancho aur seekho

Chalo code ko doosre sample, `n = 10`, par chalate hain aur factors ko badalte dekhte hain.

[[visual:cups-dry-run]]

3 factors 10, 11 aur 12 se shuru hote hain. Pehla loop 12, yaani 3 ka multiple, dhoondhta hai aur use 4 banata hai. Doosra loop 10, yaani pehla even factor, dhoondhta hai aur use 5 banata hai. Product 5 · 11 · 4 hai 220, jo print hota hai.

Ab sabse bade input, `n = 2 · 10^6`, ke baare me bina visual ke socho. Factors hain 2000000, 2000001 aur 2000002. 2000001 ke digits ka sum 3 hai, isliye wo 3 ka multiple hai aur 666667 ban jaata hai. 2000000 even hai aur 1000000 ban jaata hai. Product hai 1000000 · 666667 · 2000002 = 1333335333334000000. Sabse badi beech ki value khud jawab hai, lagbhag 1.33 · 10^18, seedhe product ka 8 · 10^18 kabhi nahi.

Sabse bade input, `n = 2 · 10^6`, par 3 approaches ki tulna ye hai:

| approach | steps | time |
|---|---|---|
| double loop, O(n^2) | lagbhag 2 · 10^12 | 5 ghante se zyada |
| single loop, O(n) | lagbhag 4 · 10^6 | kuch milliseconds |
| formula, O(1) | lagbhag 10 | naapne layak bhi nahi |

Agar tum apna code test karo, to aise inputs chuno jo har ek ek idea todein. Sabse chhote pyramids ke liye 1 aur 2 lo. 4 aur 7 lo, jahan `n(n + 1)` 3 ka multiple nahi hai, galat jagah jaldi division pakadne ke liye. 32-bit product ke liye 1290 lo. Sabse bade jawab aur double loop ke liye 2 · 10^6 lo. 1, 2, 4 aur 7 ke expected jawab hain 1, 4, 20 aur 84.

**Time complexity:** formula ke liye O(1): 3 numbers par 2 chhote loops aur 2 guna. Single loop O(n) hai, aur double loop O(n^2).

**Space complexity:** O(1).

Dilchasp observations:

- **Ek hi jawab ke liye 3 speeds.** O(n^2) ghante leta hai, O(n) milliseconds, O(1) kuch nahi. Yahan single loop hi kaafi hai; formula har `n` ke liye kaafi hai.
- **Chalti value saath rakhne se poora ek loop hat jaata hai.** Double loop se single loop par jaana is chapter ka sabse aam speed-up hai.
- **Har sum 1 factor jodta hai.** 1s jodne se `n` milta hai. `k` jodne se n(n + 1) / 2. Triangles jodne se n(n + 1)(n + 2) / 6. Summing ka har naya level agle number se guna karta hai aur agli ginti se divide: 1, phir 2, phir 3. Agar Raju kabhi poore pyramids ka dher banaye, to total n(n + 1)(n + 2)(n + 3) / 24 hoga.
- **Jawab chunne ki ginti hai.** n(n + 1)(n + 2) / 6, n + 2 cheezon me se 3 chunne ke tareekon ki ginti hai. Isiliye ye hamesha poora number hota hai.

Aam galtiyan:

- Double loop. Ye sahi hai, aur TLE hai.
- `int n` ke saath seedha likha product. Ye `n = 1290` se overflow hota hai, bhale hi nateeja `long long` me jaaye.
- `n + 2` se guna karne se pehle `n(n + 1)` ko 6 se divide karna. Remainder kho jaata hai; `n = 4` 18 deta hai.
- Single loop me `layer` ya `total` ke liye `int`.
- JavaScript me saadha `Number`. Jawab `n = 378077` se 2^53 paar karta hai.

Is chapter ke related sawaal: `divisor-count-sqrt` (ek aur case jahan behtar loop bound dheeme loop ki jagah leta hai) aur `even-sum-pairs` (har jodi check karne ki jagah formula se ginti).

Interview follow-ups:

- **Agar `n` 10^7 tak ho sakta?** Tab jawab lagbhag 1.67 · 10^20 hai, jo 64 bits me bilkul nahi aata. C++ me `__int128` lo (aur use digit dar digit print karo), Java me `BigInteger`, ya Python, jisme bade integers built-in hain. Ab pehle divide karna nahi bachata, kyunki jawab khud bahut bada hai.
- **Agar jawab modulo 10^9 + 7 maanga jaaye?** Pehle divide karo, bilkul upar jaise, jab factors abhi asli numbers hain. Phir har factor ka modulo 10^9 + 7 lo aur har step ke baad modulo ke saath guna karo. Pehle modulo lekar baad me divide mat karo: remainder ab 3 ka multiple nahi rehta. (Doosra tareeka 6 ke modular inverse se guna karna hai.)
- **Agar layer `k` me `k · k` cups ka square hota?** Total hai 1^2 + 2^2 + ... + n^2 = n(n + 1)(2n + 1) / 6. Wahi surakshit division chalta hai: `n` aur `n + 1` me se ek even hai, aur `n`, `n + 1`, `2n + 1` me se ek 3 ka multiple hai.
- **Raju ke paas `C` cups hain. Wo kitni poori layers bana sakta hai?** Total `n^3 / 6` jaisa badhta hai, isliye `n`, `6C` ke cube root ke paas hai. Formula ko check banakar `n` par binary search karo: lagbhag 60 steps, har ek O(1).

**Revision card:** total = n(n + 1)(n + 2) / 6, `n = 2 · 10^6` par lagbhag 1.33 · 10^18, isliye `long long` / `long` / `BigInt` lo. Seedha product 8.000012 · 10^18 abhi bhi 2^63 − 1 se neeche aata hai, par phir bhi pehle divide karo: 3 ka multiple 3 se, ek even factor 2 se, phir guna. Aakhri factor se pehle kabhi `n(n + 1) / 6` nahi.

**Jab formula me division ho, to us factor ko divide karo jiske baare me pata hai ki wo multiple hai, aur numbers badhne se pehle karo.**
