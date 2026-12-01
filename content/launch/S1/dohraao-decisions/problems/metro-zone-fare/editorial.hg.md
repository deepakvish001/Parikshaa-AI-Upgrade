## Samasya

**Ek metro line me stations 1 se `n` tak hain. Stations 1 se `k` tak zone 1, `k` + 1 se 2`k` tak zone 2, aur aise hi aage. `s` se `e` ki trip ka kiraya `s` = `e` ho to 0, warna 10 aur har paar ki gayi zone boundary ke 15. Kiraya chhapo (1 ≤ n, k ≤ 10^9).**

```text
Input:  20 5 3 12
Output: 40
```

Ye problem saada hisaab lagta hai, aur hai bhi, jab har tukda sahi ho. Par har tukde me ek chhota jaal chhupa hai. Station ke zone ke liye dhyaan wale `− 1` ke saath integer division chahiye. Boundaries ki ginti ke liye `abs` chahiye, kyunki trip kisi bhi taraf ja sakti hai. Khaali trip ka apna niyam chahiye. Aur bahut lambi line par kiraya `int` ki limit paar kar jaata hai. Ye poore decisions chapter ka achha revision hai, upar se thodi number sense ke saath.

## Samasya samjho

Chalo code likhne se pehle wahi purane sawaal poochte hain.

**Input.** Ek line me 4 poore numbers `n`, `k`, `s` aur `e`. Starter ne inhe pehle hi 64-bit variables me padh liya hai.

- `n` kis kaam ka hai? Ye batata hai ki line kitni lambi hai aur `s` aur `e` ko range me rakhta hai. Kiraya khud `n` ko bilkul use nahi karta. Ye dhyaan dene layak hai: har input formula me nahi chahiye hota.
- Kya `k` 1 ho sakta hai? **Haan.** Tab har station apna zone hai, aur har kadam ek boundary paar karta hai.
- Kya `k` `n` se bada ho sakta hai? **Haan.** Tab saare stations zone 1 me hain, aur har asli trip 10 ki hai.
- Kya `s` `e` se bada ho sakta hai? **Haan.** Train dono taraf chalti hai. 12 se 3 ki trip wahi boundaries paar karti hai jo 3 se 12 ki trip.
- Kya `s` `e` ke barabar ho sakta hai? **Haan.** Tab koi safar nahi karta, aur kiraya 0 hai.

**Output.** Ek poora number: rupaye me kiraya.

**Process.** `s` ka zone aur `e` ka zone nikaalo. Paar ki gayi boundaries ki ginti ye hai ki 2 zone numbers kitni door hain. Phir kiraye ka niyam lagao, special case `s = e` sabse pehle.

> **Note:** Ek hi zone ke andar ki trip ka kiraya bhi 10 hai. 15 rupaye sirf har paar ki gayi boundary ke liye jude hain. To `k` = 5 ke saath station 6 se station 10 ki trip 10 ki hai, aur base 10 "zone 1 ke liye" nahi hai: wo train lene ke liye hi hai.

## Hal tak pahuncho

**Pehle, station ka zone.** Chalo `k` = 5 lete hain aur pehle stations ke zones haath se likhte hain, seedhe statement se: stations 1 se 5 zone 1, 6 se 10 zone 2, 11 se 15 zone 3.

| Station x | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| zone | 1 | 1 | 1 | 1 | 1 | 2 | 2 | 2 | 2 | 2 | 3 | 3 |
| x / 5 | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 2 | 2 | 2 |
| (x − 1) / 5 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 | 2 | 2 |

3rd row wo pehla idea aazmati hai jo zyaadatar logon ko aata hai: `k` se bhaag do. Ye lagbhag sahi hai, par ye ek station pehle badal jaata hai. Station 5 ko `5 / 5 = 1` milta hai, stations 6 se 9 jaisa, jabki station 5 stations 1 se 4 ke saath ka hai. 10 par bhi yahi hota hai. To `x / k + 1` `k` ke har multiple wale station ko, jo apne zone ka **aakhri** station hai, agle zone me daal deta hai.

4th row ise theek karti hai. Agar hum pehle 1 ghata dein, to station 5 4 ban jaata hai, aur `4 / 5 = 0`. Station 6 5 ban jaata hai, aur `5 / 5 = 1`. Ab value bilkul 5 aur 6 ke beech badalti hai, aur 10 aur 11 ke beech, zones ki tarah hi. To:

`zone(x) = (x − 1) / k + 1`

**`− 1` kyun chalta hai?** Stations ko 1 ki jagah 0 se gino: station 1 number 0 hai, station 2 number 1, aur aise hi. Is ginti me zone 1 numbers 0 se `k` − 1 rakhta hai, zone 2 `k` se 2`k` − 1, aur har zone `k` ke multiple par shuru hota hai. Tab `k` se integer division pehle zone ke liye bilkul 0 deta hai, doosre ke liye 1, aur aise hi. 1 jodne se wo wapas 1 se numbered zones par aa jaata hai.

> **Note:** Jab bhi 1 se numbered cheezon ko `k` size ke blocks me baanto, `(x − 1) / k` use karo. Ye wahi trick hai jo ye nikaalti hai ki koi item kis page par hai, ya koi roll number kis bench par baitha hai. Saada `x / k` sirf tab sahi hai jab ginti 0 se shuru ho.

**Phir, paar ki gayi boundaries.** Zones track ke saath order me hain. Zone 1 se zone 3 jaane wali train ko 1 aur 2 ke beech ki boundary paar karni hogi, phir 2 aur 3 ke beech wali: ye 3 − 1 = 2 boundaries hain. Aam taur par ye 2 zone numbers ka farak hai. Par trip station 1 ki taraf ja sakti hai, aur tab farak negative hai. Zone 3 se wapas zone 1 jaana bhi 2 boundaries paar karta hai. To:

`crossed = abs(zone(s) − zone(e))`

**Aakhir me, kiraye ka niyam.** Agar `s` `e` ke barabar hai, to koi trip nahi, aur kiraya 0 hai. Warna wo `10 + 15 × crossed` hai. Order par dhyaan do: humein `s == e` pehle test karna hai. Agar hum sirf `crossed` dekhte, to 0 boundaries wali trip 10 ki hoti, aur "koi trip nahi" wala case bhi 10 ka. Ye ek hi `crossed` wale alag cases hain, isliye sirf station numbers hi unhe alag bata sakte hain.

Ab poora plan examples par test karte hain.

**Udaharan 1:** `20 5 3 12` → `40`

Kyun ye example? Ye pehla sample hai, ek normal aage ki trip. `zone(3) = 2 / 5 + 1 = 1`, `zone(12) = 11 / 5 + 1 = 3`. `crossed = |1 − 3| = 2`. Kiraya 10 + 2 × 15 = 40 hai.

**Udaharan 2:** `20 5 10 6` → `10`

Kyun ye example? Ye doosra sample hai, aur ye ek saath 2 jaal test karta hai. Station 10 `k` ka multiple hai, zone 2 ka aakhri station: `zone(10) = 9 / 5 + 1 = 2`. Station 6 zone 2 ka pehla station hai: `zone(6) = 5 / 5 + 1 = 2`. Ek hi zone, isliye `crossed = 0` aur kiraya 10. Galat formula `x / k + 1` ke saath station 10 zone 3 me hota, aur kiraya galti se 25 hota. Trip ulti disha me bhi jaati hai, 10 se neeche 6 tak.

**Udaharan 3:** `100 10 95 5` → `145`

Kyun ye example? Ye ulti disha ki ek lambi trip hai. `zone(95) = 94 / 10 + 1 = 10`, `zone(5) = 4 / 10 + 1 = 1`. Farak `zone(e) − zone(s)` 1 − 10 = −9 hai. `abs` ke bina kiraya 10 + 15 × (−9) = −125 hota, aisa kiraya jo musafir ko paise deta hai. `abs` ke saath `crossed = 9` aur kiraya 10 + 135 = 145 hai.

**Udaharan 4:** `7 7 3 3` → `0`

Kyun ye example? Shuru aur aakhri ek hi station hai. Zones barabar hain, isliye `crossed = 0`. Special niyam ke bina program 10 chhaapta hai. Niyam 0 kehta hai, kyunki koi trip nahi.

**Udaharan 5:** `1000000000 1 1 1000000000` → `14999999995`

Kyun ye example? Ye sabse bada kiraya hai. `k` = 1 ke saath har station ek zone hai, isliye station 1 zone 1 hai aur station 10^9 zone 10^9. `crossed = 10^9 − 1 = 999999999`. Kiraya 10 + 15 × 999999999 = 14999999995 hai. Ye lagbhag 1.5 × 10^10 hai, lagbhag 2.1 × 10^9 ki `int` limit se kaafi upar.

Ye rahe 5 examples ek table me:

| n k s e | zone(s) | zone(e) | crossed | s = e? | Fare |
|---|---|---|---|---|---|
| 20 5 3 12 | 1 | 3 | 2 | no | 40 |
| 20 5 10 6 | 2 | 2 | 0 | no | 10 |
| 100 10 95 5 | 10 | 1 | 9 | no | 145 |
| 7 7 3 3 | 1 | 1 | 0 | yes | 0 |
| 1000000000 1 1 1000000000 | 1 | 1000000000 | 999999999 | no | 14999999995 |

**Numbers kitne bade ho sakte hain?** Har input zyada se zyada 10^9 hai, jo `int` me aata hai. Har zone number bhi zyada se zyada 10^9 hai. Sirf ek badi value `15 × crossed` hai, 15 × (10^9 − 1) tak. To inputs `int` me safe hain, par kiraya nahi. C aur C++ me hum sab kuch `long long` me rakhte hain; Java me `long`. JavaScript me `Number` poore numbers ko lagbhag 9 × 10^15 tak exact rakhta hai, isliye 1.5 × 10^10 `BigInt` ke bina theek hai. Python kabhi overflow nahi hota.

> **Note:** Ek achhi aadat hai har guna wali line ke liye poochhna "ye line sabse badi kya value bana sakti hai?". Yahan inputs aur zones `int` ke liye kaafi chhote hain, aur sirf aakhri line, `10 + 15 × crossed`, ko 64 bits chahiye. Agar shuru se sab 64-bit rakho, to wo line dhoondhni hi nahi padti.

**Observations.**

- `n` formula me kabhi nahi aata. Wo sirf `s` aur `e` ki seema tay karta hai.
- Kiraya sirf zones par aur is par nirbhar hai ki `s = e` hai ya nahi, is par nahi ki kitne stations paar hue. 1 station ki trip 25 ki ho sakti hai, aur `k` − 1 stations ki trip 10 ki.
- Trip aur uski wapsi ka kiraya ek jaisa hai, kyunki `abs` disha ki parwaah nahi karta.
- Special case `s = e` stations par test hona chahiye, zones par nahi.

### Brute force

Sabse seedha tareeka train me baith jaata hai. 2 stations me se chhote se shuru karo aur ek ek station bade tak chalo. Station `x` aur station `x` + 1 ke beech zone boundary bilkul tab hai jab `x` apne zone ka aakhri station ho, yaani jab `x` `k` ka multiple ho. Unhe gino:

```text
lo ← min(s, e), hi ← max(s, e)
boundaries ← 0
FOR x FROM lo TO hi − 1:
    IF x % k = 0 THEN boundaries ← boundaries + 1
IF s = e THEN PRINT 0
ELSE PRINT 10 + 15 × boundaries
```

Ye zone formula kabhi use nahi karta, aur hamesha chhote station se chal kar disha sambhal leta hai, isliye ye achha alag check hai. Par ise `|s − e|` steps lagte hain, 10^9 tak, jo bade tests ke liye bahut dheema hai. Isme loop bhi hai, agle chapter ka. Hum ise sirf chhoti lines par checker ki tarah rakhte hain.

### Optimal

```text
READ n, k, s, e
zs      ← (s − 1) / k + 1
ze      ← (e − 1) / k + 1
crossed ← |zs − ze|
IF s = e THEN fare ← 0
ELSE fare ← 10 + 15 × crossed
PRINT fare
```

`IF` ek ternary me badhiya baithta hai: `fare = (s == e) ? 0 : 10 + 15 * crossed`. Integer division use karo: C, C++ aur Java me poore numbers par `/` pehle hi fraction hata deta hai; Python me `//` likho; JavaScript me `Math.floor` use karo.

**Ek galat mod: `zone = x / k + 1`.** Ye pehla formula hai jo dimaag me aata hai, aur zyaadatar stations ke liye sahi hai. Ye sirf `k` ke multiples par fail hota hai, isliye haath se test karte waqt ise chhodna aasaan hai. Doosre sample me ye station 10 ko zone 3 me daal deta hai aur 10 ki jagah 25 chhaapta hai.

**Ek aur galat mod: `s = e` bhool jaana.** Formula `10 + 15 × crossed` `s = e` par 10 deta hai, kyunki zones milte hain. Ye theek lagta hai, par statement kehta hai ki kahin na jaane wali trip 0 ki hai.

**Teesra galat mod: `abs` nahi.** `crossed = ze − zs` likhna har aage ki trip ke liye chalta hai, isliye dono samples paas ho sakte hain. Par station 1 ki taraf boundary paar karne wali kisi bhi trip ke liye ginti negative hai aur kiraya galat, negative bhi. `100 10 95 5` −125 chhaapta hai.

**Chautha galat mod: `int` kiraya.** Har input `int` me aata hai, isliye har jagah `int` use karna swaabhaavik hai. Par `15 × crossed` lagbhag 1.5 × 10^10 tak pahunch sakta hai. C aur C++ me `int` overflow hota hai, aur chhapa kiraya bematlab number hai. Guna hone se pehle kiraye ko 64-bit banao.

## Code likho

Submit karne se pehle ye check karo:

- Kya zone `(x − 1) / k + 1` hai, `− 1` ke saath, aur integer division?
- Kya boundaries ki ginti `abs(zs − ze)` hai?
- Kya `s == e` stations par test karte ho, aur tab 0 chhaapte ho?
- Kya warna kiraya `10 + 15 × crossed` hai?
- Kya kiraya `long long` (C, C++) ya `long` (Java) me rakha hai?
- Kya `20 5 10 6` par `10`, `100 10 95 5` par `145`, aur `7 7 3 3` par `0` chhapta hai?
- Kya `1000000000 1 1 1000000000` par `14999999995` chhapta hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample, `20 5 3 12`, par code ka dry run karte hain.

[[visual:metro-fare-dry-run]]

| Step | k | s | e | zs | ze | crossed | fare |
|---|---|---|---|---|---|---|---|
| read | 5 | 3 | 12 | – | – | – | – |
| zs | 5 | 3 | 12 | 1 | – | – | – |
| ze | 5 | 3 | 12 | 1 | 3 | – | – |
| crossed | 5 | 3 | 12 | 1 | 3 | 2 | – |
| fare | 5 | 3 | 12 | 1 | 3 | 2 | 40 |

`zs = 2 / 5 + 1 = 1` aur `ze = 11 / 5 + 1 = 3`. Phir `crossed = |1 − 3| = 2`. 3 12 nahi hai, isliye kiraya 10 + 2 × 15 = 40 hai, aur `40` chhapta hai.

Ab doosra sample, `20 5 10 6`, isi table me haath se karo: `zs = 9 / 5 + 1 = 2`, `ze = 5 / 5 + 1 = 2`, `crossed = 0`, `fare = 10`.

**Tests kaise bane hain.** Hidden tests ek ek karke har jaal par nishana lagate hain. `k` ke multiple par shuru ya khatam hone wali trips `x / k + 1` ko pakadti hain. `s = e` wali trips missing special case ko pakadti hain. Station 1 ki taraf ki trips missing `abs` ko pakadti hain. `k` = 1 wali bahut lambi lines 1.5 × 10^10 ke paas ke kiraye banati hain aur `int` kiraye ko pakadti hain. Baaki tests `n` se bada `k`, `k` se kam stations wala aakhri zone, aur kai random chhoti lines use karte hain.

**Time complexity (samay) kya hai?** O(1): 2 divisions, ek `abs`, ek comparison aur ek guna, line kitni bhi lambi ho. Brute force O(|s − e|) hai.

**Space complexity kya hai?** O(1): kuch 64-bit dabbe.

**Dilchasp observations.**

- Yahi `(x − 1) / k + 1` `x`-th item ka page number deta hai jab har page `k` items dikhata hai, ya flat number `x` ki manzil jab har manzil par `k` flats hon. Ye programming ke sabse zyada dobara use hone wale chhote formulas me se ek hai.
- Iska saathi block ke andar ki jagah hai: `(x − 1) % k + 1` har zone ke pehle station ke liye 1 hai aur aakhri ke liye `k`. Saath milkar ye ek number ko "zone aur seat" me badal dete hain.
- Kyunki sirf zones matter karte hain, boundary paar karne wali 1 station ki trip ek zone ke andar kai stations ki trip se mehengi hai. Asli kiraya systems me bhi yahi ajeeb baat hai.

**Aam galtiyan.**

- `(x − 1) / k + 1` ki jagah `x / k + 1`.
- `s = e` ka niyam bhool jaana.
- `abs` chhod dena, jisse ulti trips galat ho jaati hain.
- Kiraye ke liye `int` use karna.
- Python me normal division (`/` decimal deta hai), ya JavaScript me `Math.floor` nahi.

> **Note:** "Blocks me baanto" wale kisi bhi formula ke liye block ka pehla aur aakhri item, aur agle block ka pehla item test karo. Yahan wo stations `k`, `k` + 1 aur 2`k` hain. Off-by-one galti hamesha inme se kisi ek par dikhti hai.

**Related problems.** `rooms-overlap-area` ko bhi aisi values ka 64-bit guna chahiye jo akele `int` me aati hain. `cheapest-data-plan` ek fixed hisse aur ek per-unit hisse se daam banata hai, yahan ke 10 aur 15 ki tarah.

**Interview follow-up.** Agar zones alag alag size ke hon, ek list me diye hue, jaise zone 1 me 4 stations, zone 2 me 7, aur aise hi? Tab ek division kaafi nahi: tum zone sizes jodte jaoge jab tak station `x` paar na ho, ya, bahut saare sawaalon ke saath, sizes ke running totals rakh kar unme search karoge. Ek aur follow-up: agar line ek loop ho, ki station `n` ke baad train wapas station 1 par aaye? Tab ghoomne ke 2 raaste hain, aur kiraya 2 raaston me se kam boundaries wala use karega, ghadi wala wahi "chhoti taraf" idea.

**Har zone `(x − 1) / k + 1` se nikaalo, boundaries `abs` se gino, `s == e` pehle test karo, aur kiraya 64-bit me rakho: `s == e ? 0 : 10 + 15 × crossed`.**
