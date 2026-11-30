## Samasya

**Mrinal Shivamogga me stationery ki dukaan chalata hai. Ek single pen `a` rupaye ka hai, aur 3 pens ka ek sealed pack `b` rupaye ka (1 ≤ a, b ≤ 10^9). Dukaan me pack khola nahi ja sakta. `t` customers aate hain (1 ≤ t ≤ 10^4), aur har ek ko bilkul `n` pens chahiye (1 ≤ n ≤ 10^9), ek bhi zyada nahi. Har customer ke liye wo sabse kam paisa chhaapo jisse bilkul `n` pens aa jaayein.**

```text
Input:  4
        7 5 12
        7 5 16
        1 100 1
        3 4 12
Output: 29
        35
        100
        12
```

Ye multi-case dhaanche me lipti ek chhoti "sabse achha chunaav" wali paheli hai. Har customer apne `n`, `a` aur `b` ke saath ek alag paheli hai. Jawab ek chhota formula hai, par formula tabhi bharosemand lagta hai jab tum dekh lo ki wo **kyun** sahi hai. Isliye hum use chhote cases se banayenge, ek dheeme tareeke se jaanchenge, aur tab jaakar likhenge.

## Samasya samjho

**Input.** Line 1 me `t` hai. Phir `t` lines aati hain, har ek me 3 numbers `n a b`. Starter khaali hai, isliye `t` aur har case tum khud padhoge.

Chalo wo sawaal poochhte hain jo ek dhyaan se padhne wala poochhta hai.

- Kya customer `n` se zyada pens khareed kar baaki phek sakta hai? **Nahi.** Bilkul `n` pens. To agar `n = 4`, to 2 packs (6 pens) allowed nahi hai.
- Kya pack toda ja sakta hai? **Nahi.** Pack ya to 3 pens hai ya kuch nahi.
- Kya pack hamesha per pen sasta hai? **Nahi.** Kabhi kabhi `b`, `3 × a` se zyada hota hai. Tab 3 single pens pack se behtar hain. Dukaan koi discount ka vaada nahi karti.
- Agar `b` bilkul `3 × a` ho to? Tab ek pack aur 3 singles barabar ke hain. Koi bhi chunaav wahi total deta hai.
- Agar `n` 1 ya 2 ho to? Tab koi pack fit hi nahi hota, kyunki pack me 3 pens hain. Customer ko singles hi lene padte hain.
- Jawab kitna bada ho sakta hai? Agar singles sabse achhe hain, to cost `n × a` hai, jo 10^9 × 10^9 = 10^18 ho sakti hai. Ye 2^31 − 1 se bahut aage hai, jo lagbhag 2.1 × 10^9 hai. Akela `3 × a` bhi 3 × 10^9 ho sakta hai, jo `int` ke liye bahut bada hai.

**Output.** `t` lines, har ek par ek number: us customer ki sabse kam cost.

> **Note:** Yahan jo bhi number guna hota hai use 64-bit hona chahiye: `n`, `a`, `b`, `3 * a` aur cost. C aur C++ me `long long` (aur C me `%lld`), Java me `long`, aur JavaScript me `BigInt` use karo, kyunki 10^18, 2^53 se zyada hai.

## Hal tak pahuncho

Hum formula ka andaaza nahi lagate. Hum chunaav likhte hain, chhote `n` try karte hain, aur pattern dhoondhte hain.

Customer `k` packs aur `s` single pens le sakta hai. Pens ka jod milna chahiye: `3k + s = n`. Cost `k × b + s × a` hai. Kyunki `s = n − 3k`, asli chunaav sirf `k` hai, packs ki ginti, 0 se `n / 3` tak (whole-number division).

**Udaharan 1:** `n = 7, a = 5, b = 12` → `29`

Kyun ye example? Ye pehle sample ka pehla case hai, aur pack 3 singles se sasta hai (12 < 15). Chalo `k` ka har chunaav likhte hain:

| k (packs) | s (singles) | Cost |
|---|---|---|
| 0 | 7 | 0 × 12 + 7 × 5 = 35 |
| 1 | 4 | 1 × 12 + 4 × 5 = 32 |
| 2 | 1 | 2 × 12 + 1 × 5 = 29 |

Har extra pack 3 singles ki jagah leta hai. Isse cost `b − 3a = 12 − 15 = −3` badalti hai. To har pack 3 rupaye bachata hai, aur hume jitne fit hon utne packs chahiye: `k = 7 / 3 = 2`. Aakhri pen single hai, kyunki teesra pack 9 pens bana dega.

**Udaharan 2:** `n = 7, a = 5, b = 16` → `35`

Kyun ye example? Customer wahi hai, par ab pack 3 singles se mehnga hai (16 > 15). Table:

| k (packs) | s (singles) | Cost |
|---|---|---|
| 0 | 7 | 35 |
| 1 | 4 | 36 |
| 2 | 1 | 37 |

Ab har pack apni jagah wale 3 singles se 1 rupaya **zyada** padta hai. To sabse achha hai koi pack nahi: `7 × 5 = 35`. Jo program hamesha packs leta hai, wo yahan 37 chhaapta hai.

**Udaharan 3:** `n = 1, a = 100, b = 1` → `100`

Kyun ye example? Pack lagbhag muft hai, par usme 3 pens hain aur customer ko 1 chahiye. Koi pack fit nahi hota, to akela chunaav 100 ka 1 single hai. Jo program poore packs tak "round up" karta hai, wo 1 chhaapega, jo 2 pens zyada khareedta hai.

**Udaharan 4:** `n = 3, a = 4, b = 12` → `12`

Kyun ye example? Ye barabari hai: `b = 3a`. Ek pack ya 3 singles, dono 12 ke hain. Formula ko dono tarah 12 dena chahiye, aur wo deta hai.

**Chhote n ki table.** `a = 5` aur `b = 12` rakho, aur `n` 1 se 6 tak haath se sabse achhi cost nikaalo. Har `n` ke liye packs ki har fit hone wali ginti try karo.

| n | Sabse achha tareeka | Cost | n / 3 | n % 3 |
|---|---|---|---|---|
| 1 | 1 single | 5 | 0 | 1 |
| 2 | 2 singles | 10 | 0 | 2 |
| 3 | 1 pack | 12 | 1 | 0 |
| 4 | 1 pack + 1 single | 17 | 1 | 1 |
| 5 | 1 pack + 2 singles | 22 | 1 | 2 |
| 6 | 2 packs | 24 | 2 | 0 |

Aakhri 2 columns padho. Sabse achhe tareeke me packs ki ginti hamesha `n / 3` hai, aur singles ki ginti hamesha `n % 3`. Har single par cost 5 badhti hai aur har naye pack par 12. Ab yahi table `b = 16` ke saath banao: har row `n × 5` ban jaati hai, kyunki pack kabhi faayda nahi deta. Table abhi kuch saabit nahi karti, par ye bilkul bata deti hai ki saabit kya karna hai.

**Pattern.** Dekho ek pack kya karta hai. 3 singles ko 1 pack se badalne par cost bilkul `b − 3a` badalti hai, chahe hamare paas pehle se kitne bhi packs hon. To cost `k` me ek seedhi line hai:

`cost(k) = n × a + k × (b − 3a)`

- Agar `b < 3a`, to har pack paisa bachata hai, to sabse zyada packs lo: `k = n / 3`.
- Agar `b > 3a`, to har pack paisa gawaata hai, to koi pack mat lo: `k = 0`.
- Agar `b = 3a`, to koi fark nahi padta.

Dono haalat ek formula me aa jaate hain. 3 pens ke har group ke liye pack aur 3 singles me jo sasta ho wo do: `min(b, 3a)`. Bache hue `n % 3` pens (0, 1 ya 2) singles hi honge. To:

`answer = (n / 3) × min(b, 3a) + (n % 3) × a`

**Koi aur mix kabhi behtar kyun nahi?** Mix kuch aisa hoga jaise "kuch packs, par sabse zyada nahi". Seedhi line wale niyam se, agar ek pack faayda deta hai to har pack utna hi faayda deta hai, isliye jaldi rukna bas bachat phenkna hai. Aur agar ek pack nuksaan deta hai, to har pack deta hai. Koi beech ka point nahi jo jeete. Bache hue pens alag hain: 1 ya 2 pens pack ban hi nahi sakte, isliye wo hamesha singles hain.

> **Note:** Bache hue pens `n % 3` hain, aur wo hamesha singles me khareede jaate hain, tab bhi jab packs bahut saste hon. Bache hue pens ke liye pack lena matlab extra pens lena, aur customer ko bilkul `n` chahiye.

**Observations.**

- Jawab sirf 2 cheezon par tikta hai: 3 ke kitne poore groups hain (`n / 3`), aur bache hue (`n % 3`).
- Jab `n` 3 ka multiple hai, bacha hua 0 hai aur `a` sirf `min(b, 3a)` ke through maayne rakhta hai.
- Cases ek doosre ko asar nahi karte. Ek customer se agle tak kuch le jaane ki zaroorat nahi, isliye har case bas padha, hal kiya aur chhaapa jaata hai.

### Brute force

0 se `n / 3` tak har `k` try karo, aur sabse chhoti cost rakho.

```text
READ t
REPEAT t TIMES:
    READ n, a, b
    best ← n × a
    FOR k FROM 0 TO n / 3:
        cost ← k × b + (n − 3k) × a
        IF cost < best THEN best ← cost
    PRINT best
```

Ye udaharanon wali table hi hai, loop se bani. Ye saaf taur par sahi hai, kyunki ye khareedne ka har allowed tareeka dekhta hai. Isliye ye ek badhiya **checker** hai: hum kai chhote inputs par apne formula ko isse milaate hain.

Par asli limits ke liye ye bahut dheema hai. `n = 10^9` ke saath loop ek hi customer ke liye lagbhag 3.3 × 10^8 rounds chalta hai, aur 10^4 customers ho sakte hain. Ye lagbhag 3 × 10^12 steps hain, bahut zyada.

### Optimal

```text
READ t
REPEAT t TIMES:
    READ n, a, b          (all 64-bit)
    pack ← min(b, 3 × a)
    cost ← (n / 3) × pack + (n mod 3) × a
    PRINT cost
```

Har case kuch hi operations hai, `n` chahe jo ho.

**Ek galat mod: hamesha packs lo.** "Packs to deal hi hote hain" dukaan ke baare me ek andaaza hai, statement ka sach nahi. Formula `(n / 3) × b + (n % 3) × a` sirf tab sahi hai jab `b ≤ 3a`. Udaharan 2 par ye 35 ki jagah 37 chhaapta hai. `min(b, 3a)` hi us pack se bachata hai jo deal nahi hai.

**Ek aur galat mod: bache hue pens ke liye bhi packs.** Jab packs saste hon, `(n + 2) / 3` packs lena, yaani round up karna, lalchaata hai. Udaharan 3 par ye 1 chhaapta hai. Ye hamare jawab se sasta deal bhi lag sakta hai, par ye wo pens khareedta hai jo customer ne maange hi nahi. "Bilkul `n`" ise mana karta hai.

**Teesra galat mod: 32-bit numbers.** `int` ke saath `3 * a` tabhi overflow ho jaata hai jab `a` lagbhag 7.1 × 10^8 se upar ho. Tab `min(b, 3 * a)` ek negative number chun sakta hai, aur jawab bekaar hai. Agar `3 * a` theek bhi hota, `(n / 3) * pack` lagbhag 3.3 × 10^17 tak pahunch sakta hai. Formula ka har variable 64-bit hona chahiye.

> **Note:** C++ me `long long pack = min(b, 3 * a);` likhna tabhi safe hai jab `a` khud `long long` ho. Agar `a` `int` hai, to `3 * a` pehle 32 bits me banta hai aur store hone se pehle hi overflow ho jaata hai. `n`, `a` aur `b` ko padhte waqt hi `long long` declare karo.

## Code likho

Submit karne se pehle ye list dekho.

- Kya tum pehle `t` padhte ho, aur phir har case ke bilkul 3 numbers?
- Kya `n`, `a` aur `b` 64-bit variables me padhe jaate hain, taaki `3 * a` aur products bhi 64-bit hon?
- Kya pack ki keemat `min(b, 3 * a)` hai, sirf `b` nahi?
- Kya bache hue `n % 3` pens singles me, `a` ke bhaav, khareede jaate hain?
- Kya case `n = 1` ya `n = 2`, `n × a` deta hai?
- C me kya tum `%lld` se padhte aur chhaapte ho?
- JavaScript me kya tum `n`, `a`, `b` aur cost ke liye `BigInt` use karte ho?
- C++ me kya tum `endl` ki jagah `"\n"` se chhaapte ho, kyunki 10^4 lines ho sakti hain?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:cheapest-pens-dry-run]]

| Case | n | a | b | 3a | pack | n / 3 | n % 3 | Cost |
|---|---|---|---|---|---|---|---|---|
| 1 | 7 | 5 | 12 | 15 | 12 | 2 | 1 | 2 × 12 + 1 × 5 = 29 |
| 2 | 7 | 5 | 16 | 15 | 15 | 2 | 1 | 2 × 15 + 1 × 5 = 35 |
| 3 | 1 | 100 | 1 | 300 | 1 | 0 | 1 | 0 + 1 × 100 = 100 |
| 4 | 3 | 4 | 12 | 12 | 12 | 1 | 0 | 1 × 12 + 0 = 12 |

Saare 4 expected output se milte hain. Case 2 dilchasp row hai: pack ki jo keemat use hui wo 15 hai, 3 singles ki keemat, kyunki asli pack mehnga hai.

Ab 2 bade cases, jo size jaanchte hain:

- `n = a = b = 10^9`: `3a = 3 × 10^9`, to `pack = 10^9`. `n / 3 = 333333333` aur `n % 3 = 1`. Cost 333333333 × 10^9 + 10^9 = 333333334000000000 hai.
- `n = 10^9, a = 1, b = 10^9`: `3a = 3`, to `pack = 3`. Cost 333333333 × 3 + 1 = 1000000000 hai. Yahan singles jeette hain, aur jawab bas `n × a` hai.

**Reset karne ko kuch kyun nahi.** Kai multi-case problems me khatra ek sum ya flag hota hai jo ek case se agle me chala jaata hai. Yahan har value har round me nayi padhi jaati hai aur turant use hoti hai, isliye koi chalta hua total hai hi nahi. Bacha hua akela multi-case khatra padhna hai: har case bilkul 3 numbers hai, aur agar tumne 2 ya 4 padhe, to har agla case khisak jaata hai. `n`, `a` aur `b` ko loop ke andar declare karna ise imaandaar rakhta hai.

**Humne kaise jaancha.** Brute force har `k` try karta hai. Humne use formula ke saamne kai random chhote cases par chalaya: packs saste, mehnge aur barabar, aur har bache hue 0, 1 aur 2 ke saath. Dono hamesha milte hain. Seedhi line wali dalil ke upar ye mazboot saboot hai.

**Time complexity (samay) kya hai?** Har case O(1), to kul O(t): zyada se zyada 10^4 cases, har ek kuch steps ka. Brute force har case O(n) hai, jo `n = 10^9` ke liye bahut dheema hai.

**Space complexity kya hai?** O(1): sirf abhi ke case ke `n`, `a`, `b`, `pack` aur `cost`.

**Dilchasp observations.**

- "Bundle ko utni hi cheez khule me khareedne se milaao" wala idea kisi bhi bundle size par chalta hai. 5 ke packs ke saath jawab `(n / 5) × min(b, 5a) + (n % 5) × a` hai.
- Agar dukaan extra pens lene deti, to jawab badal jaata: bache hue pens ek aur pack bhi ho sakte, to `n % 3 > 0` hone par tum `(n / 3 + 1) × min(b, 3a)` se bhi milaate.
- Formula ko kabhi `if` ki zaroorat nahi: faisla `min` karta hai.

**Aam galtiyan.**

- `b` ko `3a` se milaaye bina hamesha packs lena.
- Bache hue pens ke liye pack lena, jo "bilkul `n`" todta hai.
- `n`, `a`, `b` ya cost ko `int` me rakhna.
- C++ me `3 * a` ko `long long` me rakhna jabki `a` `int` hai, jisse overflow pehle hi ho jaata hai.
- Case ka sirf hissa padhna, jaise `b` bhool jaana, jisse agla case galat number se shuru hota hai.

> **Note:** Haath se test ke liye hamesha ek case `b < 3a` wala, ek `b > 3a` wala, ek `b = 3a` wala, aur ek `n < 3` wala try karo. Ye 4 tarah ke cases dalil ki har shaakha cover karte hain.

**Related problems.** `cheapest-data-plan` ek customer ke liye sabse achha plan chunne ke liye keemten milaata hai. `bulk-order-bill` ko badi quantities ke liye 64-bit totals chahiye. `t-cases-steps-to-zero` ek aur multi-case problem hai jahan ek seedha niyam pehle chhote udaharanon se saabit hota hai.

**Interview follow-up.** Dukaan `c` rupaye me 10 pens ka ek box jod deti hai. Ab 3 sizes hain, aur seedhi line wali trick ek kadam me faisla nahi karti, kyunki boxes aur packs aapas me takraate hain. Ek safe tareeka hai bache hue hisse ke liye boxes ki har mumkin ginti try karna (chhoti range kaafi hai, kyunki 3 boxes ko 10 packs se badla ja sakta hai), aur baaki ke liye 2-size wala formula use karna. Chunne se pehle interviewer se poochho ki `n` kitna bada hai.

**Har customer ke liye 3 pens ke har poore group ka `min(b, 3a)` do, bache hue `n % 3` pens singles me lo, aur har number 64 bits me rakho.**
