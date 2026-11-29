## Samasya

**Ek ghadi 24-hour roop me time `h:m` dikhati hai (0 ≤ h ≤ 23, 0 ≤ m ≤ 59). Hour hand aur minute hand ke beech ka chhota angle degrees me chhapo, bilkul 1 decimal ke saath, jaise `22.5` ya `90.0`.**

```text
Input:  9 45
Output: 22.5
```

Ye poore module ka revision problem hai, thodi si geometry me lipta hua. Humein rates chahiye (degrees per hour, degrees per minute), 24-hour ghadi ko 12-hour face par modne ke liye `%`, `abs` aur `min`, aur dhyaan se print. Sabse badhiya trick hai **decimals se poori tarah bachna**: hum half-degrees me ginte hain, jo poore numbers hain.

## Samasya samjho

Chalo code likhne se pehle wahi purane sawaal poochte hain.

**Input.** Ek line me 2 poore numbers, `h` aur `m`. Starter ne inhe pehle hi `int` variables me padh liya hai.

- Kya ghanta 24-hour roop me hai? **Haan.** `h` 13, 20 ya 23 ho sakta hai. Par ghadi ke face par sirf 12 ghante hain, isliye 13:00 bilkul 1:00 jaisa dikhta hai.
- Kya `h` 0 ya 12 ho sakta hai? **Haan.** Dono hour hand ko face ke upar, 12 ke nishaan par, rakhte hain.
- Kya `m` 0 ho sakta hai? **Haan.** Tab minute hand seedha upar point karta hai.

**Output.** Ek number jisme point ke baad bilkul 1 digit ho. Angle `0.0` se `180.0` tak hai, kyunki hum hamesha suiyon ke beech ke 2 angles me se **chhota** lete hain.

**Process.** Pata karo har sui kahan point karti hai, 12 se clockwise naapa gaya angle. Farak lo. Agar wo aadhe chakkar se zyada hai, to doosri taraf wala lo.

> **Note:** Suiyon ke beech hamesha 2 angles hote hain, aur unka jod 360° hota hai. 9:00 par ek taraf 270° hai aur doosri taraf 90°. Statement chhota wala maangta hai, isliye jawab kabhi 180° se zyada nahi hota.

## Hal tak pahuncho

**Pehle, suiyon ki speed.** Ek poora chakkar 360° hai.

- **Minute hand** 60 minute me poora chakkar lagata hai. Isliye wo har minute 360 / 60 = 6° chalta hai. `m` minute par wo `6 × m` degrees par point karta hai.
- **Hour hand** 12 ghante me poora chakkar lagata hai. Isliye wo har ghante 360 / 12 = 30° chalta hai. Isiliye ghadi par ghanton ke nishaan 30° door hain.
- Par hour hand ek nishaan se doosre par kood kar nahi jaata. Wo poore ghante dheere dheere chalta hai. 60 minute me wo 30° chalta hai, isliye ek minute me 30 / 60 = 0.5°. `h:m` par wo `30 × (h % 12) + 0.5 × m` degrees par point karta hai.

`h % 12` 24-hour time ko 12-hour face par le aata hai: 13 ban jaata hai 1, 20 ban jaata hai 8, 12 ban jaata hai 0, aur 0 0 hi rehta hai.

Ab in speeds ko un times par test karte hain jo sab jaante hain.

**Udaharan 1:** `3 0` → `90.0`

Kyun ye example? 3:00 par suiyan right angle banati hain, jo sabne dekha hai. Check: hour hand 30 × 3 + 0 = 90° par hai, minute hand 6 × 0 = 0° par. Farak 90° hai. Formula us baat se milta hai jo hum pehle se jaante hain, isliye speeds sahi hain.

**Udaharan 2:** `6 0` → `180.0`

Kyun ye example? 6:00 par suiyan ulti dishaon me point karti hain. Hour hand 180° par hai, minute hand 0° par, farak 180° hai. Dono taraf 180° hai, isliye ye sabse bada mumkin jawab hai. Ye jaanchta hai ki "chhota angle" wala step dono angles barabar hone par toot-ta nahi.

**Udaharan 3:** `9 45` → `22.5`

Kyun ye example? Ye pehla sample hai, aur ye mashhoor jaal hai. Bahut log kehte hain "9:45 par dono suiyan 9 par hain, isliye angle 0 hai". Par hour hand 45 minute se chal raha hai: 9 ke 45 × 0.5 = 22.5° aage. Isliye wo 30 × 9 + 22.5 = 292.5° par hai, aur minute hand 6 × 45 = 270° par. Farak 22.5° hai. Hour hand ki apni chaal bhoolne se 0.0 aata hai, jo galat hai.

**Udaharan 4:** `12 30` → `165.0`

Kyun ye example? `12 % 12 = 0`, isliye hour hand upar se shuru hota hai aur 30 × 0.5 = 15° chal chuka hai. Minute hand 6 × 30 = 180° par hai. Farak 165° hai. Ye jaanchta hai ki 12 0 me mudta hai, aur phir dikhata hai ki saadhe baje hour hand bilkul nishaan par nahi hota.

**Aur doosra sample:** `20 10` → `175.0`. 20 ko 8 me modo. Hour hand 30 × 8 + 5 = 245° par hai, minute hand 60° par. Ek taraf farak 185° hai, aadhe chakkar se zyada, isliye chhota angle 360 − 185 = 175° hai. `% 12` ke bina hour hand 30 × 20 + 5 = 605° par hota, poore chakkar se zyada, aur farak bekaar hota.

**Observations.**

- Farak `|30 × (h % 12) + 0.5 × m − 6 × m| = |30 × (h % 12) − 5.5 × m|` hai.
- Chhota angle `min(gap, 360 − gap)` hai.
- Hour speed ka 0.5 hi akela kaaran hai ki decimals aate hain. Aur iski wajah se har jawab ya to poora number hai ya poora number aur aadha. Kuch aur nahi ho sakta.

Ye aakhri baat exact hal ki chaabi hai. Agar har jawab 0.5 ka multiple hai, to har jawab ka **dugna** poora number hai. To chalo har angle ko **half-degrees** me naapte hain: ek poora chakkar 720 half-degrees hai.

- Minute hand har minute 12 half-degrees chalta hai: `minute2 = 12 × m`.
- Hour hand har ghante 60 half-degrees aur har minute 1 half-degree chalta hai: `hour2 = 60 × (h % 12) + m`.
- Farak `x = |hour2 − minute2| = |60 × (h % 12) − 11 × m|` hai.
- Chhota angle `angle2 = min(x, 720 − x)` hai, 0 se 360 half-degrees tak.

Ise degrees me 1 decimal ke saath chhaapne ke liye: poora hissa `angle2 / 2` hai, aur decimal `.0` hai jab `angle2` even ho aur `.5` jab odd ho. Kyunki `angle2 % 2` 0 ya 1 hai, decimal digit bas `angle2 % 2 × 5` hai.

9:45 ke liye: x = |540 − 495| = 45, angle2 = min(45, 675) = 45. Phir 45 / 2 = 22 aur 45 % 2 × 5 = 5, isliye hum `22.5` chhaapte hain.

**Saare 4 examples half-degrees me check karo.** Nayi units par bharosa karne se pehle, har example ko unse chalao. Agar koi row pehle mile degrees se alag ho, to formula kahin galat hai.

| Time | hour2 | minute2 | x | angle2 | Printed |
|---|---|---|---|---|---|
| 3:00 | 180 | 0 | 180 | 180 | 90.0 |
| 6:00 | 360 | 0 | 360 | 360 | 180.0 |
| 9:45 | 585 | 540 | 45 | 45 | 22.5 |
| 12:30 | 30 | 360 | 330 | 330 | 165.0 |

Har row milti hai. 12:30 dekho: hour2 sirf 30 hai, kyunki `12 % 12 = 0` aur sui 30 minute me 30 half-degrees chali hai.

**Units ek jaisi rakho.** Ek baar half-degrees par aa gaye, to formula ka har number bhi half-degrees me hona chahiye. Poora chakkar 720 hai, 360 nahi, isliye doosri taraf `720 − x` hai. 2 units ko milana, jaise `min(x, 360 − x)`, ek chupa hua bug hai: 6:00 ke liye ye min(360, 0) = 0 deta hai, aur program ulti dishaon wali suiyon ke liye 0.0 chhaapta hai.

> **Note:** Seedha `double` kyun nahi? Wo chal jaata, par wo 3 aise risk laata hai jinki humein zaroorat nahi. Har language double ko alag tarah chhaapti hai: C++ `cout` `90` dikhata hai aur Java `println` `90.0`, isliye tumhe 1 decimal wala fixed format yaad rakhna padta. 22.5 jaisi value poore degrees par rounding tie hai, aur languages ties ko alag round karti hain. Aur agar baad ka version 0.1° ke steps maangta, to 0.1 jaisi values exact store hi nahi hotin. `int` me half-degrees exact hain, har language me ek jaise chhapte hain, aur koi format nahi chahiye.

**Numbers kitne bade hain?** `60 × 11 = 660` sabse badi hour value hai, `11 × 59 = 649` sabse badi minute value. Sab kuch 720 se neeche rehta hai, isliye `int` kaafi hai. Is problem me overflow ki koi chinta nahi; yahan khatra logic me hai, size me nahi.

### Brute force

Suiyon ko chalao, ek ek minute, 0:00 se diye gaye time tak. Dono upar se shuru hoti hain. Har minute minute hand 12 half-degrees chalta hai aur hour hand 1, aur har ek 720 par wapas ghoom jaata hai:

```text
hourHand ← 0, minuteHand ← 0
REPEAT h × 60 + m times:
    hourHand   ← (hourHand + 1) % 720
    minuteHand ← (minuteHand + 12) % 720
gap ← |hourHand − minuteHand|
IF gap > 360 THEN gap ← 720 − gap
PRINT gap / 2, then ".5" if gap is odd, else ".0"
```

Ye bahut seedha hai: code me ek ghadi. Ise kabhi `h % 12` nahi chahiye, kyunki 720 par ghoomna wahi kaam karta hai: 12 ghante baad hour hand wapas 0 par hai. Isse ye humare formula ka achha alag check banta hai. Isme loop aur `if` hai, agle module se, aur zyada se zyada 1439 steps, isliye hum ise sirf checker ki tarah rakhte hain.

### Optimal

```text
READ h, m
hour2   ← 60 × (h % 12) + m
minute2 ← 12 × m
x       ← |hour2 − minute2|
angle2  ← min(x, 720 − x)
PRINT angle2 / 2, ".", angle2 % 2 × 5
```

C me `int` ke liye `min` nahi hai, aur `if` baad me aata hai. Ek saaf poore number wali trick 2 values me se chhoti deti hai: `min(x, y) = (x + y − |x − y|) / 2`. x = 45, y = 675 ke liye: (720 − 630) / 2 = 45. C reference yahi use karta hai.

**Ek galat mod: `h % 12` bhoolna.** 20:10 ke liye hour value 60 × 20 + 10 = 1210 half-degrees ban jaati hai, poore chakkar se zyada. Tab farak 1090 hai, aur `720 − 1090` negative hai, isliye `min` ek negative angle chunta hai. Program `-185.0` chhaapta hai. Jab result negative na bhi ho, poore chakkar se aage ki value bekaar hai.

**Ek aur galat mod: chhota angle na lena.** `x / 2` ko seedha chhaapne se sirf ek taraf ka farak milta hai. 9:00 par wo 90.0 ki jagah 270.0 hai, aur 20:10 par 175.0 ki jagah 185.0. Jawab kabhi 180.0 se zyada nahi hona chahiye.

**Teesra galat mod: koodne wali sui.** Hour hand ko `30 × (h % 12)` likhna, `+ 0.5 × m` ke bina, use aisi sui maanta hai jo poore ghante nishaan par baithi rahe. 9:45 par ye 22.5 ki jagah 0.0 chhaapta hai, aur 12:30 par 165.0 ki jagah 180.0.

## Code likho

Submit se pehle ye check karo:

- Kya main ghante ko use karne se pehle `h % 12` se modta hoon?
- Kya mere hour hand me minutes shaamil hain: `60 × (h % 12) + m` half-degrees?
- Kya minute hand `12 × m` half-degrees hai?
- Kya main `min(x, 720 − x)` leta hoon, taaki jawab zyada se zyada 180.0 ho?
- Kya main poora hissa, ek dot, aur bilkul ek digit, 0 ya 5, chhaapta hoon?
- Kya `9 45` `22.5`, `20 10` `175.0`, aur `6 0` `180.0` chhaapta hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample `9 45` par dry-run karte hain.

[[visual:clock-angle-dry-run]]

| Step | h | m | hour2 | minute2 | x | angle2 |
|---|---|---|---|---|---|---|
| read | 9 | 45 | – | – | – | – |
| hour | 9 | 45 | 585 | – | – | – |
| minute | 9 | 45 | 585 | 540 | – | – |
| gap | 9 | 45 | 585 | 540 | 45 | – |
| smaller | 9 | 45 | 585 | 540 | 45 | 45 |

Phir `22.5` chhapta hai: 45 / 2 = 22 aur 45 % 2 × 5 = 5. Degrees me hour hand 292.5° par tha aur minute hand 270° par, jo 585 aur 540 half-degrees se milta hai.

`20 10` ko isi table me haath se try karo: hour2 = 60 × 8 + 10 = 490, minute2 = 120, x = 370, angle2 = min(370, 350) = 350, jo `175.0` ki tarah chhapta hai.

**Tests kaise bane hain.** Hidden tests ek ek karke har jaal par nishaana lagaate hain. Kai times 13:00 se 23:59 tak hain, isliye gayab `h % 12` fail hota hai. Kai me ek taraf ka farak 180° se upar hai, isliye gayab "chhota angle" fail hota hai. Kai me `m` odd hai, isliye jawab `.5` par khatam hota hai aur koodne wali hour hand ya galat decimal digit dikh jaata hai. Aur kone, 0:00, 6:00, 12:00 aur 23:59, sabse chhote aur sabse bade jawab check karte hain.

**Time complexity (samay) kya hai?** O(1): kuch multiplication, ek `abs`, ek `min` aur ek print, kisi bhi time ke liye. Brute force O(h × 60 + m) hai, zyada se zyada 1439 steps.

**Space complexity kya hai?** O(1): kuch `int` boxes.

**Dilchasp observations.**

- 12 ghanton me suiyan 11 baar milti hain, 12 baar nahi. Half-degrees me farak har minute 11 badalta hai, aur poore lap ke liye use 720 chahiye, isliye ek lap 720 / 11 minute leta hai, lagbhag 65.45. Isiliye 9:45 par ya 12:00 ke baad kisi "achhe" time par bilkul milna nahi hota.
- Jawab 0.0 se 180.0 tak 0.5 ka koi bhi multiple ho sakta hai, par har ek sach me nahi aata, kyunki `m` minutes ka poora number hai.
- Subah aur shaam ek hi tasveer dete hain: `h` aur `h + 12` hamesha ek hi jawab chhaapte hain. Ye muft ka test hai: `9 45` aur `21 45` milne chahiye.

**Aam galtiyan.**

- `h % 12` nahi, jo 13:00 se 23:59 tak har time tod deta hai.
- "Chhota angle" nahi, jo 180 se upar ki values chhaapta hai.
- Koodne wali hour hand, jo har minute ka 0.5° kho deti hai.
- Double use karna aur use bina fixed format ke chhaapna, isliye `90.0` `90` ki tarah nikalta hai.
- Decimal ko sirf `angle2 % 2` se chhaapna, jo `.5` ki jagah `.1` dikhata hai.

> **Note:** Jab har jawab kisi chhote step ka multiple ho, jaise yahan 0.5 ya paise ke liye 0.01, to sab kuch step se scale karo aur poore numbers me kaam karo. Pehle multiply karo, exact nikalo, aur sirf print me use wapas decimal banao.

**Related problems.** `water-tank-fill-time` bhi minutes ko ghanton aur minutes me badalta hai, ek ceil ke saath. `time-zone-convert` `%` se ghanton ko ghadi ke chaaron taraf modta hai, bilkul yahan ke `h % 12` jaisa.

**Interview follow-up.** 12:00 ke baad suiyan bilkul kis pal milti hain? Farak ko 0 rakho: ghante `H` ke baad `t` minute ke liye `60H + t = 12t`, isliye `t = 60H / 11`. H = 1 ke liye ye 1 ke 5.4545… minute baad hai. Ek aur follow-up: agar ghadi me second hand bhi ho aur input me seconds hon to? 1/120 degree ki units me gino: ek second minute hand ko 0.1° aur hour hand ko 1/120° chalata hai, isliye un units me har sui har second poore number ke steps chalti hai, aur wahi `abs` aur `min` wala plan chalta hai.

**Ghante ko `% 12` se modo, dono suiyon ko half-degrees me chalao, `min(x, 720 − x)` lo, aur `angle2 / 2` ko `.0` ya `.5` ke saath chhapo: maths me bina decimals ke exact angles.**
