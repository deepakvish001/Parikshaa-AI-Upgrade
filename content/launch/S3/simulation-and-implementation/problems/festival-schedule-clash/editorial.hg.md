## Samasya

**Events halls me start aur end time ke saath book hote hain, dono minutes inclusive, aur jis event ka end uske start se pehle ho wo midnight ke paar chalta hai. Har clash block (wo minutes jab 2 ya zyada events ek hall share karte hain) print karo, hall aur start se sorted, aur sabse zyada busy minutes wala hall.**

```
Input:
5
1 18:00 20:30
1 20:00 21:00
2 23:30 00:30
2 00:15 01:00
1 21:00 21:00

Output:
3
1 20:00 20:30
1 21:00 21:00
2 00:15 00:30
1 181
```

Hall 1 me, pehle 2 events 20:00 se 20:30 share karte hain. Doosra event 21:00 par khatam hota hai aur teesra theek minute 21:00 hai, to wo wo 1 minute share karte hain: end inclusive hai. Hall 2 me, pehla event 23:30 se midnight ke paar 00:30 tak chalta hai, aur doosra event 00:15 par shuru hota hai, to wo 00:15 se 00:30 share karte hain. Hall 1 18:00 se 21:00 tak busy hai, jo 181 minutes hai, aur hall 2 sirf 91 minutes. To sabse busy hall, hall 1 hai.

Ye problem statement ko theek-theek padhne ke baare me hai. Algorithm har minute ka ek counter hai. Mushkil hissa uske aas-paas ke rules hain: inclusive ends, midnight paar karne wale events, blocks jo wrap nahi hone chahiye, output ka order, aur sabse busy hall ka tie rule. Har ek code ki ek line hai jise thoda galat karna aasaan hai.

## Samasya samjho

Seedha code par mat kudo. Pehle statement ke har rule ko ek checklist ki tarah likhte hain.

1. Time `HH:MM` din ka minute `60 · HH + MM` hai, 0 (00:00) se 1439 (23:59) tak ka number.
2. Event apna start minute, apna end minute aur unke beech ka har minute cover karta hai. Dono ends **inclusive** hain. 21:00 se 21:00 tak ka event theek 1 minute cover karta hai.
3. Agar end start se pehle hai, event **midnight paar karta hai**. Wo start se 23:59 tak, aur 00:00 se end tak cover karta hai. Timetable har din same hai, to midnight ke baad ke minutes usi daily timetable par aate hain.
4. Hall ka minute **busy** hai agar us hall ka kam se kam 1 event use cover kare, aur **clash minute** hai agar kam se kam 2 karein.
5. **Clash block** 1 hall me lagaatar clash minutes ka maximal run hai. Blocks kabhi wrap nahi hote: jo run 23:59 tak pahunchta hai wo wahin khatam hota hai, aur 00:00 se shuru run alag block hai.
6. Blocks ki ginti print karo, phir har block `hall start end` ki tarah, hall se aur phir start se sorted. Phir sabse zyada busy minutes wala hall aur wo number print karo. Tie par, sabse chhota hall number jeet-ta hai.

> **Note:** Rules 2 aur 3 wahan hain jahan statement aam aadat se alag hai. Zyadatar code me ranges half-open hoti hain, `[start, end)`. Yahan end minute event ka hissa hai. 10:00 se 10:00 tak ka event 1 minute lamba hai, 0 nahi.

### Input ke baare me sawaal

- Kitne events? **5 · 10^4 tak.** Saare pairs ka O(n²) comparison lagbhag 1.25 · 10^9 pairs hai jab wo 1 hall share karein, jo bahut slow hai.
- Kitne halls? **Hall numbers 1 se 1000 tak hain.** Din me 1440 minutes hain, to 1000 halls guna 1440 minutes lagbhag 1.4 · 10^6 counters hain. Ye memory aur time dono me aata hai.
- Times kaise dikhte hain? **Hamesha 5 characters, `HH:MM`, 00:00 se 23:59 tak.** To hour pehle 2 characters hain aur minute aakhri 2.

### Output ke baare me sawaal

- Kitni lines? **Blocks ki ginti `C`, phir `C` lines, phir 1 line.** Agar koi clash nahi hai, `C = 0` aur sirf 2 lines print hoti hain.
- Times kaise dikhne chahiye? **Theek `HH:MM` leading zeros ke saath,** jaise `08:05`, `8:5` nahi.
- Kya output unique hai? **Haan.** Blocks minutes se tay hain, unka order rule 6 se tay hai, aur tie rule sabse busy hall tay karta hai.

### State

Har hall ke liye, hum jaanna chahte hain ki uske 1440 minutes me se har ek ko kitne events cover karte hain. Tab har sawaal aasaan hai: 1 ya zyada count wala minute busy hai, aur 2 ya zyada clash. To state har hall ke liye 1440 counters ka 1 array hai. Hum in counters ko chaalaaki se, difference array se, bharenge, par pehle examples par pakka kar lete hain ki rules samajh aaye.

### Statement se corner cases

Koi bhi code likhne se pehle, un inputs ki list banate hain jahan laaparwah loop toot sakta hai:

- **Start end ke barabar.** Event theek 1 minute lamba hai.
- **End start se theek 1 minute pehle,** jaise 10:00 se 09:59. Event midnight paar karta hai aur poora din cover karta hai.
- **00:00 se 23:59.** Ye bhi poora din, par ye midnight paar nahi karta.
- **2 events jahan ek usi minute khatam hota hai jab doosra shuru hota hai.** Wo us 1 minute par clash karte hain.
- **2 events jahan ek doosre ke shuru hone se 1 minute pehle khatam hota hai.** Wo chhoote hain par clash nahi karte.
- **Midnight ke paar chalne wala clash.** Wo 2 blocks ki tarah print hota hai, aur 00:00 wala block pehle aata hai.
- **Hall me sirf 1 event.** Us hall me koi clash nahi hai, par wo phir bhi sabse busy ho sakta hai.
- **Kahin koi clash nahi.** Pehli line 0 hai, aur sabse busy hall phir bhi print hota hai.

## Hal tak pahuncho

Kuch chhote cases haath se chalate hain.

**Example 1:** upar wala sample.

Hall 1 me events 18:00 se 20:30, 20:00 se 21:00 aur 21:00 se 21:00 hain. Hall 1 me counts 18:00 se 19:59 tak 1 hain, 20:00 se 20:30 tak 2, 20:31 se 20:59 tak 1, 21:00 par 2, aur uske baad 0. To 2 blocks hain, 20:00 se 20:30 aur 21:00 se 21:00. Busy minutes: 18:00 se 21:00 tak, yaani `1260 - 1080 + 1 = 181`.

**Kyun ye example?** Isme 1 minute ka event hai, shared end par theek 1 minute ka clash hai, aur ek midnight event hai. 21:00 wala block sirf isliye hai kyunki end inclusive hai. Hall 2 ka busy time split bhi check karta hai: midnight se pehle 30 minutes aur baad me 61.

**Example 2:**

```
3
3 10:00 09:59
5 00:00 23:59
3 12:00 12:00
```

Pehla event apne start se 1 minute pehle khatam hota hai, to wo midnight paar karta hai aur 10:00 se 23:59 aur 00:00 se 09:59 cover karta hai: poora din. Hall 5 ka event bhi poora din cover karta hai. Hall 3 me 12:00 par doosra event hai, to 12:00 uska akela clash hai. Dono halls 1440 minutes busy hain. Tie chhote hall ko jaata hai: aakhri line `3 1440` hai.

**Kyun ye example?** Poora din 2 tareekon se likha ja sakta hai, aur dono ko 1440 minutes dene chahiye. Aur sabse busy halls tied hain, to rule 6 ka tie rule faisla karta hai.

**Example 3:**

```
4
7 23:00 00:59
7 23:50 00:10
2 08:00 08:00
2 08:01 08:02
```

Hall 7 ke dono events midnight paar karte hain. Wo midnight se pehle 23:50 se 23:59 aur baad me 00:00 se 00:10 share karte hain. Ye 2 blocks hain, 1 nahi, kyunki blocks kabhi wrap nahi hote. Start se sorted, `7 00:00 00:10` `7 23:50 23:59` se pehle aata hai. Hall 2 me events chhoote hain, 08:00 aur phir 08:01, par koi minute share nahi karte, to koi clash nahi. Hall 7 midnight se pehle 60 minutes aur baad me 60 busy hai, kul 120.

**Kyun ye example?** Ye ek saath 3 rules test karta hai: split, "no wrap" rule, aur start se sort. Jo solution blocks ko us order me print karta hai jisme wo event ke start se chalte hue milte hain, wo 23:50 pehle print karega.

Hum kya notice karte hain?

- **Har sawaal single minutes ke baare me hai.** Busy aur clash 1 hall ke 1 minute ki properties hain.
- **Din me sirf 1440 minutes hain.** To har hall ke liye, hum har minute dekhna afford kar sakte hain.
- **Midnight paar karne wala event bas 2 aam events hai,** start se 23:59 aur 00:00 se end.

### Brute force

Statement events ke beech clashes ki baat karta hai, to pehla idea events ko pairs me compare karna hai. Har hall ke liye, aur us hall ke har 2 events ke liye, wo minutes dhoondho jo wo share karte hain aur unhe clash minutes mark karo. Phir mark kiye minutes ke runs dhoondho.

```
for each hall h:
    for each pair of events (x, y) in h:
        for m in 0..1439:
            if x covers m and y covers m: clash[h][m] = true
```

Yahan "covers" rule 2 aur rule 3 saath hain: `s <= e` ho to `s <= m <= e`, warna `m >= s or m <= e`.

Ye sahi kyun hai? Minute clash minute hai jab 2 events use cover karein, aur tab wo pair use mark karta hai. Zyada se zyada 1 event se cover hua minute kisi pair se kabhi mark nahi hota.

Kitna fast hai? 1 hall me 5 · 10^4 events ke saath lagbhag 1.25 · 10^9 pairs hain, aur har pair 1440 minutes check karta hai. 1000 halls me faile hon tab bhi, har hall me 50 events har hall me lagbhag 1.2 · 10^3 pairs dete hain, aur kul 1.7 · 10^9 minute checks. Hamara C++ version hamare bade tests par lagbhag 4 se 5 seconds le gaya, 1 second ki limit ke saamne.

### Better: har minute paint karo

Pairs ki jagah, gino. Har event ke liye, uske cover kiye har minute me 1 jodo. Tab 2 ya zyada count wala minute clash hai, aur 1 ya zyada wala busy.

```
for each event (h, s, e):
    for each minute m that the event covers:
        count[h][m] += 1
```

Ye har event par zyada se zyada 1440 steps hai, to zyada se zyada 5 · 10^4 · 1440 = 7.2 · 10^7 steps. Ye C++ aur Java me kaafi fast hai, aur hamara checker yahi idea use karta hai. Par lambe event ke liye ye abhi bhi 1440 steps karta hai, aur midnight events ka split loop ke andar hota hai, jahan use galat karna aasaan hai.

### Optimal

Hum ek poori range me 1 ko O(1) me **difference array** se jod sakte hain. `diff[0..1440]` rakho, sab zero. `a` se `b` tak ke har minute me 1 jodne ke liye, dono inclusive:

```
diff[a]     += 1
diff[b + 1] -= 1
```

Saare events ke baad, minutes ko 0 se 1439 tak running sum ke saath chalo. Minute `m` par running sum `diff[0] + diff[1] + ... + diff[m]` hai, jo theek un ranges ki ginti hai jinme `m` hai.

Kyun? `a` se `b` ki range minute `a` se running sum me 1 jodti hai, aur minute `b + 1` se use wapas le leti hai. To wo theek minutes `a` se `b` ke liye ginti hai. Har range ye apne aap karti hai, to running sum minute ko cover karne wali ranges ki ginti hai. `b + 1` par dhyaan do: wo rule 2 hai, inclusive end. `b = 1439` ke saath `b + 1 = 1440`, isliye array me 1441 slots hain.

Ab poora plan:

1. Har time ko minute me parse karo.
2. `s <= e` wale event ke liye range `s` se `e` jodo. `e < s` wale event ke liye 2 ranges jodo: `s` se 1439, aur 0 se `e`. Ye rule 3 hai.
3. Badhte order me har hall ke liye running sum lo. 1 ya zyada sum wale minutes gino: wo busy minutes hain.
4. Minutes ko phir chalo aur 2 ya zyada sums ke har maximal run ko block ki tarah jamaa karo. Kyunki walk 0 se 1439 tak jaata hai aur wahin rukta hai, blocks kabhi wrap nahi hote, aur ek hall ke andar wo start se sorted nikalte hain.
5. Sabse zyada busy minutes wala hall rakho. Use sirf strictly bade count par badlo, taaki tie par sabse chhota hall jeete, kyunki halls badhte order me visit hote hain.

Kya split 1 event ko khud se clash karwa sakta hai? Nahi. 2 pieces `s` se 1439 aur 0 se `e` hain, `e < s` ke saath, to wo koi minute share nahi karte. Poore din ka event 10:00 se 09:59 bhi 10:00 se 23:59 aur 00:00 se 09:59 banta hai, jo milkar har minute theek ek baar cover karte hain. To har event apne cover kiye har minute me theek 1 jodta hai, jaisa count ko chahiye.

Checklist ke har rule ki apni line hai. Hum range update ko saaf naam wale chhote helper ki tarah likhte hain, `cover(diff, a, b)`, aur time conversions ko 2 helpers ki tarah, `minuteOf("HH:MM")` aur `clockOf(m)`. Tab main loop statement jaisa padhta hai.

Example 1 ka hall 2 chalate hain. Pehla event 23:30 se 00:30 hai, to `s = 1410` aur `e = 30`. Ye midnight paar karta hai, to hum ranges 1410 se 1439 aur 0 se 30 jodte hain: `diff[1410] += 1`, `diff[1440] -= 1`, `diff[0] += 1`, `diff[31] -= 1`. Doosra event, 00:15 se 01:00, `diff[15] += 1` aur `diff[61] -= 1` jodta hai. Running sum minutes 0 se 14 ke liye 1 hai, 15 se 30 ke liye 2, 31 se 60 ke liye 1, 61 se 1409 ke liye 0, aur 1410 se 1439 ke liye 1. To 1 block hai, 15 se 30, jo 00:15 se 00:30 hai, aur hall `61 + 30 = 91` minutes busy hai.

Kitna fast hai? Har event O(1) hai, zyada se zyada 2 ranges. Events wala har hall 1440 minutes ke 2 walks leta hai. Kul O(n + H · 1440), jahan `H` use hue halls ki ginti hai, zyada se zyada 1000. Ye 3 · 10^6 steps se kam hai.

> **Note:** Sirf events wale halls hissa lete hain. Bina event wale hall ke 0 busy minutes hain, aur kyunki kam se kam 1 event hai, kisi hall ke kam se kam 1 busy minute hai. To khaali hall kabhi sabse busy nahi ho sakta, aur hume use dekhne ki zaroorat bhi nahi.

### Lalchane wala galat raasta: exclusive end

C++ aur Java me zyadatar range code half-open likha jaata hai: `[start, end)`. `for (i = a; i < b; i++)` jaise loops aur `diff[b] -= 1` wale difference arrays aadat hain. Yahan wo aadat deti hai:

```
diff[s] += 1
diff[e] -= 1     // wrong: the end minute is part of the event
```

**Lekin ye galat jawab deta hai!** Har event apna aakhri minute kho deta hai. Example 1 me, hall 1 ka doosra event ab 20:59 par khatam hota hai aur 21:00 ka 1 minute wala event kuch bhi cover nahi karta. 21:00 wala block gaayab ho jaata hai, aur pehla block 20:00 se 20:29 ban jaata hai. Hall 1 ka busy count 180 par gir jaata hai. Example 3 ka hall 7 apne events ke har end par 2 minutes khota hai. End minute ko chhoone wala har jawab galat hai.

> **Note:** Range update likhne se pehle, statement me "inclusive" ya "from ... to ..." jaise shabd padho, aur sabse chhote event se check karo, start end ke barabar. Use 1 minute cover karna chahiye.

### Baaki galat raaste

**Galat raasta 2: midnight events ko split na karna.** Loop `for (m = s; m <= e; m++)` `e < s` hone par kuch nahi karta. Event chupchaap gaayab ho jaata hai. Example 1 me, hall 2 apna pehla event kho deta hai, to 00:15 wala clash gaayab ho jaata hai, aur uska busy count 46 par gir jaata hai. Example 2 me, hall 3 ka poore din ka event gaayab ho jaata hai.

**Galat raasta 3: saare pairs compare karna.** Ye brute force hai: sahi, aur 1 hall me hazaaron events ke saath bahut zyada slow.

**Galat raasta 4: busy minutes lengths ke jod ki tarah.** Event lengths jodna shared minute ko do baar ginta hai. Example 1 me hall 1 ko 181 ki jagah `151 + 61 + 1 = 213` milega. Busy matlab "kam se kam 1 event", to ise har minute par ginna hai.

**Galat raasta 5: block ko midnight ke paar wrap karna.** Rule 5 kehta hai 23:59 tak pahunchne wala run wahin khatam hota hai. Example 3 me hall 7 ke runs ko "23:50 se 00:10" me jodna alag output hai, 2 ki jagah 1 block ke saath.

**Galat raasta 6: galat order me print karna.** Blocks hall se aur phir start se sorted hone chahiye. Event dar event blocks jamaa karna, ya midnight block ka shaam wala hissa pehle print karna, order tod deta hai. Har hall ke minutes 0 se 1439 tak chalna, halls badhte order me, sahi order muft me deta hai.

**Galat raasta 7: galat tie rule.** Best hall ko `>` ki jagah `>=` se update karna tie par **sabse bade** hall ko jitaata hai. Example 2 me ye `3 1440` ki jagah `5 1440` print karta hai.

**Galat raasta 8: bina leading zeros ke times.** `printf("%d:%d")` `00:15` ki jagah `0:15` print karta hai. C aur C++ me `%02d:%02d` use karo, Java me `String.format("%02d:%02d", ...)`, aur JavaScript me haath se `0` jodo.

### C++ aur Java me times parse aur print karna

C++ me, `stoi(t.substr(0, 2)) * 60 + stoi(t.substr(3, 2))` `"08:05"` ko 485 padhta hai. C me, `scanf("%d:%d", &hh, &mm)` colon ko literal character ki tarah padhta hai. Java me, `Integer.parseInt(t.substring(0, 2))` kaam karta hai, aur hamara reference 4 digit characters ko `charAt` se seedha padhta hai, jo thoda fast hai. Saari values chhoti hain, to har jagah `int` kaafi hai: is problem me koi overflow trap nahi hai.

1000 halls ke liye, C++ me 2D array `int diffs[1001][1441]` lagbhag 5.8 MB hai. Ise global (ya `static`) array banao: `main` ke andar local variable ki tarah ye stack par baithega, jo aksar 1 se 8 MB tak limited hota hai. Java me, `new int[1001][]` aur sirf dikhne wale halls ke liye row allocate karna simple hai aur memory bachata hai.

## Code likho

Plan saaf hai. Pehle sanity checks:

- Kya time `60 · HH + MM` ki tarah parse hota hai, aur wapas har hisse ke 2 digits ke saath print hota hai?
- Kya range update `b + 1` use karta hai, taaki end minute shaamil ho, aur kya array me 1441 slots hain?
- Kya `end < start` wala event midnight par 2 ranges me split hota hai?
- Kya busy har minute par gina jaata hai, lengths ke jod ki tarah nahi?
- Kya blocks 23:59 par rukte hain, aur hall aur start se sorted nikalte hain?
- Kya best hall sirf strictly bade count par badalta hai, halls badhte order me?
- Kya blocks ki ginti pehle print hoti hai, 0 hone par bhi?

[[code-tabs]]

C++ aur Java code line by line match karte hain: wahi helpers `minuteOf`, `clockOf` aur `cover`, wahi split, aur har use hue hall par wahi 2 walks. C++ difference arrays ko global 2D array me rakhta hai, aur Java sirf dikhne wale halls ke liye row allocate karta hai. Dono output 1 buffer me banakar ek baar print karte hain. Python hall se uske difference array tak ki dictionary rakhta hai aur running sum ke liye `itertools.accumulate` use karta hai. JavaScript `Int32Array` rows ka `Map` use karta hai. C har time ko `scanf("%d:%d")` se padhta hai.

## Jaancho aur seekho

Python reference ko 2 halls wale chhote input par chalate hain.

[[visual:hall-clash-dry-run]]

Input 6 events hain `4 09:00 10:00`, `4 09:30 09:45`, `4 10:00 11:00` aur `6 23:59 00:01`, `6 00:00 00:00`, `6 23:59 23:59`. Hall 4 me 09:30 se 09:45 tak clash hai, aur ek aur 10:00 par, jahan pehla event khatam hota hai aur teesra shuru: phir se inclusive end. Uska busy time 09:00 se 11:00 hai, 121 minutes. Hall 6 ka pehla event midnight paar karta hai. Wo 00:00 wale event aur 23:59 wale event se clash karta hai, jo 2 alag blocks deta hai, 00:00 aur 23:59, start ke order me print hue. Hall 6 sirf 3 minutes busy hai, to hall 4 sabse busy hai.

**Time complexity:** O(n + H · 1440), jahan `H` events wale halls ki ginti hai, zyada se zyada 1000. Pairwise brute force worst case me O(n² · 1440) hai, aur har minute paint karna O(n · 1440).

**Space complexity:** difference arrays ke liye O(H · 1440), aur output.

Dilchasp observations:

- **Chhote time axis ko seedha index kiya ja sakta hai.** Har hall ke 1440 minutes bahut chhote hain, to sorting ya interval trees ki zaroorat nahi.
- **Difference array range update ko 2 point updates bana deta hai,** aur running sum use wapas badal deta hai. End par `+ 1` hi wo akeli jagah hai jahan inclusive rule rehta hai.
- **Wrap-around range 2 aam ranges hai.** Boundary par ek baar split karo, aur baaki code ko midnight ke baare me kabhi jaanna nahi padta.
- **Output ko input jitne dhyaan se padho.** Leading zeros, 0 hone par bhi print hone wali count line, aur aakhri line ka tie rule, sab jawab ka hissa hain. Galat format ke saath sahi count bhi galat jawab hai.
- **Output ka order walk ke order se aa sakta hai.** Halls aur minutes ko badhte order me chalna blocks ko pehle se sorted print karta hai, bina kisi sort call ke.

Humne ise kaise test kiya:

- Brute force har event se seedha poochhta hai ki kya wo har minute cover karta hai, bina split aur bina difference array ke, aur usne har chhota test check kiya.
- Chhoote events, jahan ek usi minute khatam hota hai jab doosra shuru hota hai, exclusive end pakadte hain.
- Midnight ke aas-paas bahut saare events missing split aur wrap hone wala block pakadte hain.
- `00:00 23:59` aur `10:00 09:59` ki tarah likhe poore din ke events split ko uske extreme par check karte hain.
- Sabse busy hall ke liye ties tie rule check karte hain.
- 5 · 10^4 events wale tests, 1 hall me ya 1000 halls me faile, pairwise comparison ka time khatam karwa dete hain.

Aam galtiyan:

- `diff[e + 1] -= 1` ki jagah `diff[e] -= 1`.
- `end < start` ke liye split nahi.
- Busy time event lengths ke jod ki tarah.
- Midnight ke paar joda gaya block.
- Blocks milne ke order me print, sorted nahi.
- Sabse busy hall chunte waqt `>` ki jagah `>=`.
- Bina leading zeros ke print hue times.
- C++ me local variable ki tarah bada 2D array.

Is chapter ki related problems: `parking-gate-log` (entries aur exits ka log jo time ke saath counts me badalta hai) aur `signal-cycle-wait` (ek daily cycle jahan times wrap hote hain).

Interview follow-ups:

- **Agar times me seconds hon, din me 86400?** Wahi difference array har hall ke 86401 slots ke saath kaam karta hai. 1000 halls ke saath ye lagbhag 8.6 · 10^7 counters hain, bahut zyada, to sirf dikhne wale halls ki row rakho, ya har hall ke range ends sort karke sweep karo.
- **Agar hume minutes nahi, clash karne wale events ke pairs chahiye hon?** Har hall ki ranges ko start se sort karo aur sweep karo, abhi bhi khuli ranges rakhte hue. Har nayi range har us khuli range se clash karti hai jiska end kam se kam uska start ho. Output khud quadratic ho sakta hai, to kaam O(n log n + pairs ki ginti) hai.
- **Agar events kai din tak chal sakein?** Tab ek minute same event se ek se zyada baar cover ho sakta hai. Gino wo kitne poore din chalta hai, wo har minute me jodo, aur sirf baaki hissa split karo.

**Revision card:** time `HH:MM` minute `60 · HH + MM` hai; dono ends inclusive, to 1441 slots ke saath `diff[a] += 1`, `diff[b + 1] -= 1`; `end < start` 2 ranges hai, start se 1439 aur 0 se end; running sum cover count deta hai; busy count ≥ 1 hai, clash count ≥ 2; blocks 0..1439 ke andar clash minutes ke maximal runs hain, halls aur minutes badhte order me chalkar mile, to sorted nikalte hain; sabse busy hall sirf strictly bade count par badalta hai; `%02d:%02d` print karo; O(n + H · 1440).

**Har time ko minute banao, jo midnight paar kare use split karo, end shaamil karo, aur har hall ka 1 running sum har sawaal ka jawab dene do.**
