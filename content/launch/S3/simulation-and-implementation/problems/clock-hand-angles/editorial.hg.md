## Samasya

**Ghadi ki minute ki sui har minute 6 degree ghoomti hai aur ghante ki sui har minute aadha degree. Har sawaal `T hh:mm` (24-hour time) ke liye suiyon ke beech chhota angle exact print karo, jaise `90` ya `7.5`. Har sawaal `C a` ke liye print karo ki din ke 1440 poore-minute times me se kitno par chhota angle theek `a` hai.**

```
Input:
7
T 03:00
T 15:15
T 09:45
T 00:00
C 7.5
T 18:30
C 90

Output:
90
7.5
22.5
0
4
15
4
```

15:15 par minute ki sui 90 degree par hai, par ghante ki sui 3 se 4 ki taraf ek chauthaai raasta chal chuki hai, 97.5 degree tak. Angle 7.5 hai.

## Samasya samjho

Ghadi ke angles maths ki paheli jaise lagte hain, par is chapter me hum unhe simulation ki tarah lete hain: har sui ko bilkul waise model karte hain jaise statement batata hai, aur ginti program se karwaate hain. Khatra 3 chhoti baaton me hai jo aasaani se chhoot jaati hain. Isliye checklist se shuru karte hain.

Apne shabdon me: Ira Howrah station ki ghadi ke neeche baithi hai. Koi 24-hour form me time bolta hai. Time ke liye use suiyon ke beech angle chahiye. Angle ke liye use jaanna hai ki din me wo kitni baar aata hai.

**Statement se checklist.**

1. **Minute ki sui.** Har minute 6 degree ghoomti hai. `mm` minute par wo 12 se `6 · mm` degree par hai.
2. **Ghante ki sui.** Har ghante 30 degree **aur** har minute aadha degree ghoomti hai. `hh:mm` par wo `30 · hour + 0.5 · mm` degree par hai, jahan `hour` dial ka ghanta hai.
3. **24-hour input.** Dial par sirf 12 ghante hain. 15:15 aur 03:15 ek jaise dikhte hain, isliye `hour = hh % 12`.
4. **Chhota angle.** 2 suiyaan 2 angles banati hain jinka jod 360 hai. Hume chhota chahiye, 0 se 180 tak.
5. **Exact output.** Bina decimal point ka poora number print karo, ya poora number aur `.5`. Kabhi `90.0` nahi, 7.5 ke liye kabhi round kiya `8` nahi.
6. **Count sawaal.** 1440 times `00:00`, `00:01`, ..., `23:59` dekho, aur wo gino jinka chhota angle theek `a` hai.

Aage ka har galat solution inme se 1 chhodta hai: rule 2 (koodti hui ghante ki sui), rule 3 (`% 12` nahi), rule 5 (rounding), ya rule 6 ki speed.

**State.** Time sawaal ke liye lagbhag koi state nahi: 2 numbers andar, 1 number bahar. Count sawaalon ke liye hum ginti ki 1 table rakhenge, ek baar bani hui. Program ko bas itni memory chahiye.

Limits:

- `q` 100000 tak hai. Har sawaal sasta hona chahiye.
- Din me sirf 24 · 60 = 1440 minute marks hain. Ye bahut chhota hai. Jo kaam har mark ko ek baar chhoota hai wo muft hai.
- Har angle zyaada se zyaada 360 degree hai. Kahin overflow nahi: `int` theek hai.

> **Note:** Output rule ka "exact" ek ishaara hai ki jawab me `double` mat lo. Jab problem me sirf aadhe ke fractions hon, to aadhi units me naapo aur har value poora number ban jaati hai.

Hal ka dhaancha:

```
build count table from all 1440 times -> for each question: T -> angle text; C -> table lookup
```

## Hal tak pahuncho

Chalo samples ko rules 1 se 4 tak haath se nikaalte hain, pehle degree me.

**Example 1:** `T 15:15`.

**Kyun ye example?** Ye ek saath 2 rules check karta hai. Ghanta 15 hai, 12 se zyaada, to rule 3 use 3 bana deta hai. Aur minute 0 nahi hai, to rule 2 ghante ki sui ko 3 se aage khiskaata hai.

- Minute ki sui: 6 · 15 = 90 degree.
- Ghante ki sui: 30 · 3 + 0.5 · 15 = 90 + 7.5 = 97.5 degree.
- Fark: 7.5. Doosra angle 352.5 hai. Chhota 7.5 hai.

**Example 2:** `T 09:45`.

**Kyun ye example?** Yahan ghante ki sui 12 se door hai aur fark bada hai, jo rule 4 ko doosri taraf se test karta hai. Ghante ki sui: 30 · 9 + 0.5 · 45 = 270 + 22.5 = 292.5. Minute ki sui: 6 · 45 = 270. Fark 22.5, doosra angle 337.5, jawab 22.5. Ab sample 3 ka `T 20:20` aazmao: dial ka ghanta 8 hai, ghante ki sui 240 + 10 = 250 par, minute ki sui 120 par. Fark 130 hai, doosra angle 230, to jawab 130. Aur 00:59 par ghante ki sui 29.5 par aur minute ki sui 354 par hai: fark 324.5 hai, aur chhota angle 360 - 324.5 = 35.5. Rule 4 maayne rakhta hai.

**Example 3:** `C 0` aur `C 180`.

**Kyun ye example?** Ye "kya" ki jagah "kitni baar" poochhta hai. Suiyaan 00:00 aur 12:00 par ek doosre ke upar hoti hain. Kya aur poore-minute times hain? 01:05 par minute ki sui 30 par hai par ghante ki sui 32.5 par, to bilkul nahi. Asal me poore minutes me sirf 00:00 aur 12:00 chalte hain, aur 180 ke liye sirf 06:00 aur 18:00. To dono ginti 2 hain. Hum ise neeche prove karenge, par pehle dhyaan do: haath se jawab dene ke liye din ka har minute check karna padta hai.

**Corner cases** jo yaad rakhne hain:

- 00:00 aur 12:00: angle 0, `0` print hota hai.
- 06:00 aur 18:00: angle 180, rule 4 ki theek seema.
- 12:xx: dial ka ghanta 0 hai, 12 nahi.
- Odd minute hamesha `.5` par khatam hone wala angle deta hai, kyunki ghante ki sui har minute aadha degree chalti hai aur minute ki sui poora number.
- 0, 0.5, 179.5 aur 180 ke count sawaal.

### Brute force

Statement ko shabdashah follow karo, exact fractions ke saath taaki koi float hume dhokha na de. Time sawaal ke liye har sui ko wahan rakho jahan rules 1 se 3 kehte hain, fark lo, aur rule 4 lagao:

```
hour   = 30 * (hh % 12) + mm / 2      (as an exact fraction)
minute = 6 * mm
d = |hour - minute|
angle = min(d, 360 - d)
```

Angle ko poore number ki tarah, ya `x.5` ki tarah print karo. Count sawaal ke liye din ke saare 1440 times par ye chalao aur match gino.

Ye saaf taur par sahi hai. Time sawaal sasta hai, par count sawaal 1440 angle computations leta hai. 100000 count sawaalon ke saath ye 1.44·10^8 computations hain. C++ me shayad nikal jaaye; Python me bahut slow hai. Aur kaam bekaar hai: har count sawaal wahi 1440 times dobara chalta hai.

### Optimal

2 badlaav ise saaf aur tez banate hain.

**Badlaav 1: aadhe-degree me naapo.** Brute force ki har position 0.5 ka multiple hai. Sab kuch 2 se guna karo:

- minute ki sui: `2 · 6 · mm = 12 · mm`
- ghante ki sui: `2 · (30 · (hh % 12) + 0.5 · mm) = 60 · (hh % 12) + mm`
- poora chakkar: `2 · 360 = 720`

Ab `d = |60 · (hh % 12) + mm - 12 · mm|` poora number hai, chhota angle `min(d, 720 - d)` hai, aur print exact hai: agar value `x` even hai to `x / 2` print karo; odd hai to `x / 2` aur uske baad `.5` (integer division ke saath). Kahin `double` nahi, isliye rounding ka sawaal hi nahi. Ek chhota helper `show(x)` ye karta hai, aur doosra, `halfAngle(hh, mm)`, rules 1 se 4 karta hai.

**Badlaav 2: count table ek baar banao.** Din me sirf 1440 times hain, aur unke angles kabhi nahi badalte. To koi bhi sawaal padhne se pehle sabke liye `halfAngle(h, m)` nikaalo aur `count[angle]` me 1 jodo. Aadhe-degree me angle 0 se 360 tak hai, to table me 361 slots hain. Count sawaal `C a` `a` ko aadhe-degree me badalta hai (`2 · whole`, aur `.5` ho to 1 aur) aur us index par `count` padhta hai.

```
count = 361 zeros
for h in 0..23, m in 0..59: count[halfAngle(h, m)] += 1
for each question:
    T hh:mm -> print show(halfAngle(hh, mm))
    C a     -> print count[2 * whole(a) + (1 if a has .5)]
```

Ye sahi kyun hai? `halfAngle` step-by-step brute force ka angle guna 2 hai: har term 2 se guna hua, aur `min(d, 360 - d)` `min(2d, 720 - 2d)` ban gaya. Table har angle ke liye theek utni ginti rakhti hai jitni brute force ginta. To har jawab brute force se match karta hai.

**Galat mod 1: koodti hui ghante ki sui.** Sabse aam galti hai ghante ki sui ko `30 · hour` par rakhna aur rule 2 bhoolna. Ye sahi lagta hai, kyunki 3:15 par ghadi "3 dikhaati hai". **Lekin ye galat jawab deta hai!** 15:15 par ye program dono suiyon ko 90 degree par rakhta hai aur `0` print karta hai. Asli ghante ki sui 4 ki taraf 7.5 degree chal chuki hai, to jawab `7.5` hai. Sample 1 par 09:45 bhi `22.5` ki jagah `0` print karta hai. Jis time ka minute 0 nahi, wo har time galat hai.

**Galat mod 2: `% 12` bhoolna.** 24-hour input ke saath `hh = 15` ke liye `30 · hh` 450 degree hai, poore chakkar se zyaada. Aadhe-degree me 15:15 par fark `|900 + 15 - 180| = 735` hai, aur phir `min(735, 720 - 735)` `-15` hai. Program `-8.5` print karta hai. Kuch times kismat se phir bhi sahi aate hain: 12:01 par fark `|720 + 1 - 12| = 709` hai, aur `min(709, 11) = 11` sahi hai, kyunki 720 theek 1 chakkar hai. Ye kismat chhote tests par bug chhupa deti hai. Rule 3 kehta hai: pehle reduce karo.

**Galat mod 3: angle ko round karna.** Jo program `double` degree me compute karta hai wo aakhri line tak theek hai, kyunki 0.5 exact store hota hai. Par agar wo `Math.round(angle)` (Java) ya `printf("%.0f")` (C) print kare, to 7.5 8 ban jaata hai, aur agar `printf("%.1f")` print kare, to 90 `90.0` ban jaata hai. Dono rule 5 todte hain. Aadhe-degree integer ye sawaal hi gayab kar deta hai.

**Galat mod 4: har sawaal par dobara ginna.** Brute force jaisa: sahi, par har count sawaal par 1440 steps. Table har 1 ko ek akele array read me badal deti hai.

> **Note:** "Inputs ka wahi chhota set, jisse kai baar sawaal poochhe jaayein" precomputed table ka signal hai. Yahan poore din me sirf 1440 states hain, to hum sabko ek baar simulate karte hain aur har sawaal ka jawab lookup se dete hain.

**Table me ek surprise.** Agar table print karo, to ek pattern dikhta hai: `count[0] = 2`, `count[360] = 2`, aur 1 se 359 tak har doosre slot me theek 4. Kyun? Maano `t = 60 · (hh % 12) + mm` pichhle 12 baje se minutes hain, 0 se 719 tak. Aadhe-degree me ghante ki sui theek `t` par hai. Minute ki sui `12 · mm` par hai, aur kyunki `12 · 60 = 720` poora chakkar hai, ye wahi disha hai jo `12 · t`. To suiyon me fark `t - 12t = -11t` hai, modulo 720 liya hua. Kyunki 11 aur 720 ka koi common factor nahi, `t` ke 0 se 719 tak chalne par `-11t` modulo 720 har value 0 se 719 tak theek ek baar leta hai. Chhota angle `r` aur `720 - r` ko jod deta hai, isliye 12 ghante me 1 se 359 tak ki har value 2 baar aati hai, aur 0 aur 360 ek baar. Din me aise 2 12-ghante ke hisse hain: 4, aur siron par 2. Table bina kisi proof ke wahi numbers deti hai, aur simulate karne ka yahi faayda hai: computer hamare liye daava check kar deta hai.

**C++ details.** `halfAngle`, `show` aur `parseAngle` ko lambdas ki tarah likho. Har sawaal 2 strings ki tarah padho. Ghanta `stoi(s.substr(0, 2))` se aur minute `stoi(s.substr(3, 2))` se lo. Poora output 1 `string` me banao.

**Java details.** Unhi naamon ke `static` helpers. Lines `BufferedReader` se padho; ghante aur minute ke liye `substring(0, 2)` aur `substring(3, 5)` use karo. Kind ko `.equals("T")` se compare karo.

**`a` ko parse karna.** `a` ko bhi float ki tarah parse mat karo. Dot par todo: poora hissa guna 2, aur `.5` tha to 1 aur. Isse poora program integers me rehta hai.

## Code likho

Type karne se pehle code ko checklist se milao:

- Rule 2: kya ghante ki sui me `+ mm` (aadhe-degree me) hai?
- Rule 3: kya ye `hh % 12` hai?
- Rule 4: kya jawab `min(d, 720 - d)` hai, aur `d` pehle absolute value liya gaya?
- Rule 5: kya print `show` se hota hai, kahin `double` ke bina?
- Rule 6: kya table ek baar, sawaalon se pehle, 361 slots ke saath bani?

Sochne ka kaam helpers karte hain; main loop sirf sawaal padhta hai, 1 helper bulaata hai, aur 1 line jodta hai. Is chapter ka har simulation isi shape ka nishaana rakhta hai.

[[code-tabs]]

C++ code me 3 lambdas hain aur 361 ginti ka `vector<int>`, jo din par 2 nested loops se bharta hai. Java code me wahi 3 helpers `static` methods hain. Python code time branch me `hour` aur `minute` ko alag variables me nikaalta hai, jo neeche ka dry run dikhata hai; helper `half_angle` wahi arithmetic dohraata hai.

## Jaancho aur seekho

Chalo sample 1 ko code se chalaate hain.

[[visual:clock-dry-run]]

03:00 par ghante ki sui 180 aadhe-degree par hai aur minute ki sui 0 par: angle 180 aadhe-degree hai, jo `90` print hota hai. 15:15 par ghante ki sui 180 + 15 = 195 par aur minute ki sui 180 par: fark 15 aadhe-degree, `7.5` print hota hai. 09:45 par 585 ke saamne 540: 45, `22.5` print hota hai. 00:00 par dono 0 par hain. Sawaal `C 7.5` `count[15]` padhta hai, jo 4 hai. 18:30 par 390 ke saamne 360: 30, `15` print hota hai. Sawaal `C 90` `count[180]` padhta hai: 4.

Pehle saare 3 samples chalao. Phir kuch haath se checks:

- `T 06:00` aur `T 18:00`: `d = 360`, `min(360, 360) = 360`, `180` print.
- `T 12:30`: dial ghanta 0, ghante ki sui 30, minute ki sui 360, `d = 330`, `min(330, 390) = 330`, `165` print.
- `T 02:11`: ghante ki sui 131, minute ki sui 132, `d = 1`, `0.5` print.

Phir stress test, fractions wala brute force integer code ke saamne:

```
for i in $(seq 1 300); do
  echo "$i 20 mixed" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Har test me 20 random sawaal, aadhe times aur aadhe counts, ke saath hamara code saare 300 seeds par match hua. Asal me yahan aur aage ja sakte ho: sirf 1440 mumkin time sawaal aur 361 mumkin count sawaal hain, to 1 test un sabko poochh sakta hai, aur 1 comparison poora input space check kar deta hai.

> **Note:** Jab input space chhota ho (yahan 1440 times), to poora test karo. Exhaustive test kitne bhi random tests se zyaada mazboot hai, aur 1 run ka kharcha hai.

**Time complexity:** `O(1440 + q)`: table ek baar, phir har sawaal `O(1)`.

**Space complexity:** output ke alaava `O(1)`: 361 numbers ki table.

Dilchasp baatein:

- **Aadhi units floats hata deti hain.** Jab saari values 1/2 (ya 1/10, ya paise ke liye 1/100) ki multiples hon, unhe bada karo aur integers me kaam karo.
- **Compute se pehle reduce karo.** `hh % 12` shuru me aata hai, aakhir me marammat ki tarah nahi.
- **Chhota state space table bulaata hai.** 1440 states, 100000 sawaal: states ek baar simulate karo.
- **Table me ek theorem chhupa hai.** 0 aur 180 ke alaava har angle din me theek 4 baar aata hai, kyunki 11 aur 720 ka koi common factor nahi.

Humne kaise test kiya:

- Exact fractions wale brute force ne har chhota test check kiya.
- Odd minute wale times rounding pakadte hain.
- 12:00 se 23:59 tak ke times chhoota `% 12` pakadte hain.
- Jin times ka minute 0 nahi, wo koodti ghante ki sui pakadte hain.
- 100000 count sawaal dobara ginna pakadte hain.

Aam galtiyan:

- Minutes ko nazarandaaz karti ghante ki sui.
- `% 12` ke bina `hh`.
- `double` ko galat format me print karna, ya round karna.
- Bhoolna ki jab `d` 180 se zyaada ho to chhota angle `360 - d` hai.

Is chapter ki related problems: `date-after-days` (ek aur "pehle cycle ke modulo se reduce karo" problem) aur `signal-cycle-wait` (fixed lambaai ki dohraati cycle, jiska jawab step-by-step simulation ki jagah arithmetic se).

Interview follow-ups:

- **Agar ghadi me seconds ki sui ho aur times `hh:mm:ss` hon?** 1/120 degree me naapo: ghante ki sui har second 1/120 degree chalti hai. Har value phir poora number hai.
- **Kin exact palon par (poore minute nahi) suiyaan ek doosre ke upar aati hain?** Aadhe-degree me real `t` ke saath `t ≡ 12t (mod 720)` hal karo: `11t` 720 ka multiple hai, to 12 ke baad `t = 720k / 11` minute, 12 ghante me 11 baar.
- **Agar ginti times ki ek range ke liye ho, jaise 09:00 se 17:00?** 1440 times par har angle ke prefix counts banao, aur 1 ghataav se jawab do.
- **Agar dial me 24 ghante hon, jaise kuch railway ghadiyon me?** Tab ghante ki sui har ghante 15 degree ghoomti hai; rule 2 aur rule 3 badalte hain, aur checklist theek batati hai kahan.

**Revision card:** aadhe-degree har angle ko poora banate hain. `d = |60 · (hh % 12) + mm − 12 · mm|`, angle `min(d, 720 − d)`, `d / 2` print karo aur odd ho to `.5`. 1440 times se 361-slot count table ek baar banao.

**Jab problem ka har number aadhe ka multiple ho to aadhe me gino, aur jab din me sirf 1440 states hon to sabko ek baar simulate karo aur jawab lookup karo.**
