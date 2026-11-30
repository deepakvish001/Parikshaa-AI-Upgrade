## Samasya

**Daniel ki book me trip profits hain (har ek −10^6 se 10^6 tak), har line me ek, aur phir end ka nishaan `1000001`. 1 se 10^5 trips hain. Sabse chhoti trip, sabse badi trip, aur trips ka average bilkul 2 decimals ke saath chhaapo.**

```text
Input:  1200
        450
        980
        2100
        1000001
Output: 450 2100 1182.50
```

Ye problem module ke 2 loop ideas milati hai: ek sentinel loop jo "ek khaas number tak" padhta hai, aur ek chalta hua minimum, maximum aur total. Akele har idea aasan hai. Saath me inme 3 classic traps hain.

## Samasya samjho

**Input.** Hamein nahi bataya gaya ki kitni trips hain. Hum sirf itna jaante hain ki list `1000001` par khatam hoti hai. Starter `x`, `total`, `count`, `lo` aur `hi` declare karta hai, aur read loop aap likhte ho.

- Kya `1000001` ek trip hai? **Nahi.** Ise minimum, maximum, total ya count ko nahi badalna chahiye.
- Kya har trip profit ho sakti hai? **Haan.** Tab minimum ek positive number hai, 0 nahi.
- Kya har trip loss ho sakti hai? **Haan.** Tab maximum negative hai.
- Kya total 2^31 − 1 ke paar ja sakta hai? **Haan.** 10^6 ki 10^5 trips 10^11 banati hain. Ek trip `int` me aa jaati hai, par total ko 64 bits chahiye.
- Kya average poora number hai? **Hamesha nahi.** 50 / 3 16.666... hai, jo `16.67` chhapta hai.

**Output.** Ek line: minimum, maximum aur average, single spaces ke saath.

> **Note:** Sentinel aisi value hai jo sirf end batati hai. Surakshit shape hai "padho, test karo, use karo, phir padho". Loop se pehle ek number padho, `while` me use test karo, andar use karo, aur agla number body ke aakhri kadam me padho.

## Hal tak pahuncho

Daniel apni book line by line padhta hai. Wo dimaag me 4 cheezein rakhta hai: ab tak ki sabse buri trip, ab tak ki sabse achhi trip, ab tak ka sum, aur kitni trips dekh li. Jab wo `1000001` par pahunchta hai, ruk kar bhaag deta hai. Bilkul yahi loop hum likhte hain.

**Udaharan 1:** `1200 450 980 2100`, phir `1000001` → `450 2100 1182.50`

Kyun ye example? Ye pehla sample hai. Har trip profit hai. Agar `lo` 0 se shuru ho, to koi trip 0 se chhoti nahi, aur program minimum `0` chhaapta hai. `lo` ko pehli trip se shuru karna ise theek karta hai. Average 1182.5 ye bhi dikhata hai ki 2 decimals chhaapne hain: `1182.50`, `1182.5` nahi.

**Udaharan 2:** `-300 500 -150`, phir `1000001` → `-300 500 16.67`

Kyun ye example? Ye doosra sample hai. Minimum negative hai, aur average 50 / 3 poora number nahi hai. Integer division 16 deta, isliye decimal me bhaag dena zaroori hai.

**Udaharan 3:** `-5 -2 -9`, phir `1000001` → `-9 -2 -5.33`

Kyun ye example? Har trip loss hai. Agar `hi` 0 se shuru ho, to maximum galti se 0 hi rehta hai. Ye Udaharan 1 ka ulta roop hai.

**Udaharan 4:** `5`, phir `1000001` → `5 5 5.00`

Kyun ye example? Ye sabse chhoti list hai. Loop body ek baar chalti hai. Minimum, maximum aur average teeno wahi trip hain.

| padha x | loop me? | lo | hi | total | count |
|---|---|---|---|---|---|
| 1200 | haan | 1200 | 1200 | 1200 | 1 |
| 450 | haan | 450 | 1200 | 1650 | 2 |
| 980 | haan | 450 | 1200 | 2630 | 3 |
| 2100 | haan | 450 | 2100 | 4730 | 4 |
| 1000001 | nahi | 450 | 2100 | 4730 | 4 |

**Observations.**

- Aakhri row padhi jaati hai par kabhi use nahi hoti. Sentinel isi ke liye hai.
- `lo` aur `hi` sirf ek asli trip se shuru ho sakte hain. Problem kam se kam 1 trip ka vaada karti hai, isliye pehla padha number hamesha trip hai.
- End me `count` kabhi 0 nahi hota, isliye bhaag hamesha safe hai.

### Brute force

Saare numbers ek list me padho. List ko wahan kaato jahan `1000001` hai. Phir language ko `min`, `max` aur `sum` nikalne do.

```text
nums ← all the numbers of the input
trips ← the part of nums before 1000001
PRINT min(trips), max(trips), sum(trips) / length(trips) with 2 decimals
```

Ye sahi hai, par ye memory me 10^5 tak numbers rakhta hai, aur isme lists lagti hain, jo course me baad me aati hain.

### Optimal

```text
total ← 0, count ← 0          (total is 64-bit)
READ x
lo ← x, hi ← x
WHILE x ≠ 1000001:
    total ← total + x
    count ← count + 1
    IF x < lo: lo ← x
    IF x > hi: hi ← x
    READ x
PRINT lo, hi, total / count with 2 decimals
```

**Ek galat mod: do-while jo padhta hai, jodta hai aur uske baad test karta hai.** Body `1000001` ke liye bhi chalti hai. Maximum hamesha `1000001` ban jaata hai, count 1 zyada hota hai, aur average bahut upar chala jaata hai. Pehla sample `450 1000001 200946.20` chhaapta hai.

**Ek aur galat mod: `lo = 0` aur `hi = 0`.** Ye bekhatar lagta hai. Jab trips me dono signs hon tab ye sahi hai, isiliye ye kamzor test pass kar sakta hai. Jab saari trips profit hon, ya saari loss, tab ye galat hai.

> **Note:** Minimum ya maximum ko kabhi apne banaye number, jaise 0, se shuru mat karo. Use pehli asli value se shuru karo. Tab wo hamesha list ki ek value hota hai.

## Code likho

Submit karne se pehle ye jaancho:

- Kya pehla number `while` se pehle padha gaya?
- Kya agla number loop body ki aakhri line me padha gaya?
- Kya `lo` aur `hi` pehli trip se shuru hote hain?
- Kya `total` 64-bit hai (`long long`, `long`)?
- Kya aap `(double) total / count` se decimal me bhaag dete ho?
- Kya aap bilkul 2 decimals chhaapte ho?
- Kya samples `450 2100 1182.50` aur `-300 500 16.67` chhaapte hain?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:trip-book-dry-run]]

| kadam | x | kya hota hai |
|---|---|---|
| loop se pehle | 1200 | `lo` aur `hi` 1200 bante hain |
| round 1 se 4 | 1200, 450, 980, 2100 | jode aur gine gaye |
| test | 1000001 | loop rukta hai; kuch nahi judta |

**Time complexity (samay) kya hai?** O(n), jahan n trips ki ginti hai: har number ek baar padha jaata hai aur kuch steps leta hai. 10^5 trips ke saath ye kuch laakh steps hain. Space O(1) hai: 5 variables, book chahe jitni lambi ho. Brute force ka time same hai par space O(n).

**Mazedaar observations.**

- 2 decimals tak rounding print format karta hai. Aapko haath se round nahi karna.
- 2.125 jaisa exact tie alag languages me alag round ho sakta hai, isliye tests use avoid karte hain. Aapko use handle nahi karna.
- Agar sentinel 0 hota, to 0 rupees ki trip likhi hi nahi ja sakti. Isiliye Daniel ne aisa number chuna jahan tak koi trip nahi pahunch sakti.

**Aam galtiyan.**

- Sentinel ko trip ki tarah jodna.
- `lo` ya `hi` ko 0 se shuru karna.
- 2 poore numbers ka bhaag karke 16.67 ki jagah 16 paana.
- `int` total jo badi books me wrap ho jaata hai.
- `1182.50` ki jagah `1182.5` chhaapna.

> **Note:** Sentinel loop ko 3 tarah ke input se test karo: 1 value, saari values ek sign ki, aur mix. Har tarah ek alag bug pakadti hai.

**Related problems.** `sum-until-zero` total aur count wala seedha sentinel loop hai. `smallest-and-largest-of-n` ginti di hone par minimum aur maximum rakhta hai. `average-marks-two-decimals` decimal average 2 decimals ke saath chhaapta hai.

**Interview follow-up.** Agar Daniel ye bhi jaanna chahe ki sabse achha profit kaunsi trip par aaya, tie par pehli aisi trip? Trip number ka ek counter rakho, aur jab bhi `x > hi` ho use `best_at` me save karo. Strict `>` tie par pehli trip rakhta hai.

**Loop se pehle padho, `while` me test karo, aakhir me phir padho; `lo` aur `hi` pehli value se shuru karo; sum 64 bits me; decimal me bhaag do.**
