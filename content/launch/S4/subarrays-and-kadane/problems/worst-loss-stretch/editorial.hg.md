## Samasya

**`n` dino ke results `v[1..n]` diye hain (profit positive, nuksaan negative). Lagaatar dino ke block ka sabse chhota total dhoondho. Block me kam se kam 1 din hota hai, to jab har din profit ho tab jawab sabse chhota din hai.**

```
Input:
8
3000 -2000 -1500 2500 -4000 1000 -1500 2000

Output:
-5500
```

Sabse bura daur din 2 se 7 hai: `-2000 - 1500 + 2500 - 4000 + 1000 - 1500 = -5500`. Iske andar 2 acche din hain, din 4 aur din 6. Hum unhe kaat nahi sakte, kyunki daur me gap nahi hota, aur unse pehle ruk jaane par baad ke nuksaan bahar reh jaate.

## Samasya samjho

Turant code par mat koodo. Ye problem `cricket-best-spell` ke best spell ko ulta karke bana hai, to chalo dekhte hain theek kya badalta hai aur kya wahi rehta hai.

Daur **lagaatar dino ka ek block** hai, ek subarray, din `l` se din `r` tak. Uska total andar ke dino ka jod hai. Hume **sabse chhota** total chahiye. Joseph ka bank ye isliye poochhta hai kyunki ye business ka sabse gehra gaddha dikhata hai: agar bank unhe paisa udhaar de, to wo jaanna chahta hai ki wo kitna lamba bura mausam jhel sakte hain.

Wo details jo output tay karti hain:

- **Daur me kam se kam 1 din hota hai.** Total 0 wala koi khaali daur nahi.
- **Din positive, negative ya 0 ho sakte hain.** Nuksaan wale daur me acche din bhi ho sakte hain.
- **Agar har din profit hai, to jawab positive hai.** Tab har daur positive hai, aur din jodne se total sirf badhta hai, to sabse chhota daur akela sabse chhota din hai.
- **Hum sirf total print karte hain.** Farak nahi padta ki sabse bura daur kahan hai, ya kai tie hon to kaunsa.

Kitne daur hain? Pehle jaise, `n · (n + 1) / 2`: `n = 8` par 36, `n = 2 · 10^5` par lagbhag `2 · 10^10`.

Hal ka dhaancha, hal jaanne se pehle:

```
read v -> look at stretches l..r -> keep the smallest total -> print it
```

> **Note:** "Sabse chhota" wale problems me wahi jaal chhupa hota hai jo "sabse bada" wale me, bas sign ulte. Sabse bade version me, saare negative input 0 se shuru hone wale best ko todta hai. Sabse chhote version me, saare positive input 0 se shuru hone wale worst ko todta hai. Khud se poochho ki kaunsa input tumhari shuruaati value ko jhootha bana deta hai.

### Input ke baare me sawaal

- Kitne din? **1 se 2 · 10^5 tak.** 1 din par jawab wahi din hai.
- Ek result kitna bada? **-10^9 se 10^9 tak.** Profit, nuksaan aur 0 sab allowed hain.
- Ek total kitna chhota ho sakta hai? **`-n · 10^9 = -2 · 10^14` tak.** Iske liye 64-bit type chahiye: C++ me `long long`, Java me `long`. -10^9 ke 3 din bhi -3 · 10^9 banate hain, jo sabse chhote `int` se neeche hai, jo lagbhag -2.1 · 10^9 hai.
- Kya results sorted hain? **Nahi.** Wo dino ke kram me hain.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan.** Har akela din ek daur hai.
- Kya jawab positive ho sakta hai? **Haan,** jab har din profit ho.
- Kya wo 0 ho sakta hai? **Haan,** jaise jab sabse bura daur 0 wala akela din ho, ya ek block jiska jod 0 ho aur koi usse bura na ho.
- Kya kai output sahi ho sakte hain? **Nahi.** Hum 1 number print karte hain.

Chhote sawaal, par har ek code badalta hai: 64-bit type aur worst ki shuruaati value.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 8`, results `3000 -2000 -1500 2500 -4000 1000 -1500 2000` → `-5500`.

**Kyun ye example?** Sabse bura daur lamba hai aur uske andar acche din hain, to "sirf bure din jodo" ya "pehle acche din par ruk jao" dono fail hote hain. Ye acche din 1 ke baad shuru hota hai aur acche din 8 se pehle khatam hota hai, to ye bhi test karta hai ki daur kahan shuru aur khatam ho.

**Example 2:** `n = 4`, results `1200 800 1500 900` → `800`.

**Kyun ye example?** Koi nuksaan hai hi nahi. Har daur positive hai, aur sabse bura akela sabse chhota din hai, 800. Jo hal apna worst 0 se shuru karta hai wo yahan 0 print karta hai, par kisi daur ka total 0 nahi.

**Example 3:** `n = 6`, results `-500 700 -300 -400 200 -100` → `-700`.

**Kyun ye example?** Sabse bura daur, din 3 aur 4, chhota hai. Use baayen badhane me din 2 ka +700 lagta hai, aur daayen badhane me din 5 ka +200. Ye dikhata hai ki ek accha din, agar kaafi bada ho, to wahan rukna faayde ka hai.

Chalo Example 3 par index 0 se shuru karte hain, seedhe tareeke se: pehla din `l` fix karo aur daur ko running sum ke saath badhao.

- `l = 1`: totals -500, 200, -100, -500, -300, -400. Sabse chhota -500 hai.
- `l = 2`: totals 700, 400, 0, 200, 100. Sabse chhota 0 hai.
- `l = 3`: totals -300, -700, -500, -600. Sabse chhota -700 hai.
- `l = 4`: totals -400, -200, -300. Sabse chhota -400 hai.
- `l = 5`: totals 200, 100. Sabse chhota 100 hai.
- `l = 6`: total -100.

Sabme sabse chhota -700 hai, `l = 3` se `r = 4` tak. Yahi shabdon me brute force hai.

Observations:

- **Sabse bura daur kahin bhi ho sakta hai,** to hum har din kam se kam ek baar padhte hain.
- **Din `i` par khatam hone wala daur akela din `i` hai, ya din `i - 1` par khatam hone wale daur me juda din `i`.** Wahi bantwaara jo maximum wale Kadane me tha.
- **Positive prefix nuksaan ki kabhi madad nahi karta.** `l = 2` par running total +700 se shuru hota hai. Din 2 se shuru hone wala har daur din 3 se shuru hue usi daur se 700 behtar (kam bura) hai. To jab running total positive ho, start aage koodna chahiye.
- **Ye maximum ki aaine wali tasveer hai.** `v` ka sabse chhota total `-v` ke sabse bade total ka minus hai. Har niyam ulat jaata hai: "negative" "positive" ban jaata hai, `>` `<` ban jaata hai, `max` `min` ban jaata hai.

### Brute force

Seedha tareeka har `l` aazmata hai aur `r` ko running sum ke saath badhata hai.

```
worst = v[1]
for l = 1 to n:
    total = 0
    for r = l to n:
        total = total + v[r]
        if total < worst: worst = total
print worst
```

Ye saaf sahi hai: ye har daur dekhta hai, aur `worst` ek asli daur se shuru hota hai, akela din 1.

Ye kitna dheema hai? Ye `n · (n + 1) / 2` daur dekhta hai. `n = 2 · 10^5` par ye lagbhag **2 · 10^10 jod** hain. Tez C++ bhi lagbhag 10^9 seedhe kadam per second karta hai, to isse lagbhag 20 second chahiye, aur limit 1 second hai. Chhote tests par ye accha checker hai, aur yahi hamara `brute.py` hai.

> **Note:** Agar tumhare paas pehle se sahi "sabse bada" hal hai, to "sabse chhota" problem har value ko negate karke, use chalaakar, aur jawab ko negate karke hal ho sakta hai. Ye tumhare ulte code ko check karne ka accha tareeka hai: dono har test par sahmat hone chahiye.

### Optimal

Chalo Kadane ko ulta karte hain. Maan lo `cur` us daur ka **sabse chhota** total hai jo theek current din `i` par khatam hota hai. Din `i` par khatam hone wala daur ya to akela din `i` hai, total `v[i]`, ya din `i - 1` par khatam hone wala daur plus din `i`, aur unme sabse chhota `cur + v[i]` hai. To naya `cur` `v[i]` aur `cur + v[i]` me se chhota hai, aur wo sirf purane `cur` ke sign par nirbhar hai:

```
if cur > 0:  cur = v[i]          // the earlier days are a profit: they only soften the loss
else:        cur = cur + v[i]    // the earlier days are a loss (or 0): carry them
worst = min(worst, cur)
```

Jab `cur` theek 0 ho to dono vikalp same total dete hain. Kyunki hum sirf total print karte hain, farak nahi padta ki kaunsa chunein; hum aage badhaate hain.

Chalo Example 1 chalaate hain. Results `3000 -2000 -1500 2500 -4000 1000 -1500 2000` hain.

- Din 1: `cur = 3000`. Worst 3000.
- Din 2: `cur = 3000 > 0`, to naye sire se shuru: `cur = -2000`. Bura: worst -2000.
- Din 3: `cur ≤ 0`, aage badhao: `cur = -3500`. Worst -3500.
- Din 4: aage badhao: `cur = -3500 + 2500 = -1000`. Bura nahi.
- Din 5: `cur = -1000 ≤ 0`, aage badhao: `cur = -5000`. Worst -5000.
- Din 6: aage badhao: `cur = -4000`.
- Din 7: aage badhao: `cur = -5500`. Worst -5500.
- Din 8: aage badhao: `cur = -3500`.

Hum -5500 print karte hain. Din 4 dekho: accha din `cur` ko -3500 se -1000 tak uthata hai, par -1000 abhi bhi nuksaan hai, to hum use dhote rehte hain. Theek isiliye sabse bura daur din 4 aur 6 ko andar rakhta hai: unse pehle ke nuksaan unke profit se zyada gehre hain.

Ab Example 2, `1200 800 1500 900`, jahan sab profit hai:

- Din 1: `cur = 1200`, worst 1200.
- Din 2: `cur > 0`, naye sire se shuru: `cur = 800`. Worst 800.
- Din 3: `cur > 0`, naye sire se shuru: `cur = 1500`.
- Din 4: `cur > 0`, naye sire se shuru: `cur = 900`.

Hum 800 print karte hain. Sirf profit ho to har din naye sire se shuru hota hai, to `cur` bas har akela din hai, aur `worst` sabse chhota din. Niyam ye case khud sambhaal leta hai, bas `worst` din 1 se shuru ho, 0 se nahi.

**Ye sahi kyun hai?** `i` par induction se: din `i` ke baad, `cur` din `i` par khatam hone wale daur ka sabse chhota total hai. Din 1 ke liye ye `v[1]` hai, aisa ikloota daur. Din `i` ke liye, wahan khatam hone wale daur akela din `i` hain ya din `i - 1` par khatam hone wale daur din `i` se badhe hue; doosri kism me sabse chhota purana `cur` plus `v[i]` hai. Hum 2 me se chhota lete hain. Har daur kisi din khatam hota hai, to kisi bhi daur ka sabse chhota total saare dino ka sabse chhota `cur` hai, jo `worst` hai.

Ab lalchaane wale galat raaste.

Pehla **worst ko 0 se shuru karna** hai, aksar "0 par reset" style ke saath: har din `cur` me jodo, `min(worst, cur)` lo, aur positive hone par `cur = 0` karo. Example 1 par ye abhi bhi -5500 print karta hai. **Lekin ye galat jawab deta hai!** Example 2 par koi total 0 se neeche nahi jaata, to `worst` 0 hi rehta hai. Wo khaali daur ka total hai, jo allowed nahi. Seekh: minimum version me, saare positive input hi nakli shuruaati value ko pakadta hai.

Doosra **code ka sirf aadha hissa ulatna** hai. Tum maximum version copy karte ho, `cur = max(v[i], cur + v[i])`, aur sirf aakhri line `worst = min(worst, cur)` badalte ho. Ye compile hota hai aur sahi dikhta hai. Par ab `cur` din `i` par khatam hone wala **sabse bada** total hai, to tum sabse acche totals me se sabse chhota le rahe ho, jo alag cheez hai. Example 3 par ye -500 print karta hai, akela pehla din, aur -700 chhoot jaata hai. Jab koi algorithm ulto, to usme har comparison ulto, aur use aaine wale examples par test karo.

Teesra **`int`** hai. Java me `int cur` chupchaap wrap hota hai: -10^9 ke 3 din -3 · 10^9 banate hain, jo wrap hokar positive number ban jaata hai, aur sabse bura daur gaayab ho jaata hai. C++ me signed overflow undefined hai. `long long` ya `long` use karo.

> **Note:** Pakka karne ka tez tareeka ki tumne sab ulta: maximum version likho, phir dimaag me `v[i]` ki jagah `-v[i]` rakho. Har `max` `min` banna chahiye, har `<` `>` banna chahiye, aur har "agar negative" "agar positive" banna chahiye. Agar ek bhi line wahi rahi, to poochho kyun.

**C++: minimum ke liye Kadane.**

```cpp
long long cur = v[0];
long long worst = v[0];
for (int i = 1; i < n; i++) {
    if (cur > 0) cur = v[i];    // start fresh: a profit so far only softens the loss
    else cur += v[i];           // carry the earlier days
    if (cur < worst) worst = cur;
}
cout << worst << "\n";
```

**Java: wahi `long` ke saath.**

```java
long cur = v[0];
long worst = v[0];
for (int i = 1; i < n; i++) {
    if (cur > 0) cur = v[i];    // start fresh: a profit so far only softens the loss
    else cur += v[i];           // carry the earlier days
    if (cur < worst) worst = cur;
}
System.out.println(worst);
```

Yahan `v` 0-based hai, to kahani ka din `i + 1` `v[i]` hai. Values `in.nextLong()` se padho, ya kam se kam unhe `long` me jodo.

## Code likho

Agar upar ka safar saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya `cur` aur `worst` 64-bit hain?
- Kya `worst` pehle din se shuru hota hai, 0 se nahi?
- Kya naya start `cur > 0` (profit) par hai, `cur < 0` par nahi?
- Kya comparison har jagah `cur < worst` hai, `min` ke saath?
- 1 din par kya tum wahi din print karte ho?

[[code-tabs]]

Saare 5 programs `cur` rakhte hain, positive hone par naye sire se shuru karte hain, aur dekhi gayi sabse chhoti value rakhte hain, din 1 se shuru karke. C, C++ aur Java 64-bit integers use karte hain. JavaScript numbers 2^53 tak, lagbhag 9 · 10^15, exact hain, to -2 · 10^14 ke totals safe hain. Java ek chhote `BufferedReader` reader se padhta hai, kyunki `Scanner` se 2 · 10^5 numbers dheeme hote. Code cricket spell ka code hai, 3 sign ulte hue; sochna ye dhoondhne me tha ki kaunse 3.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur din-dar-din running total aur worst dekhte hain.

[[visual:worst-dry-run]]

`cur` 3000 se shuru hota hai, phir din 2 par naya start -2000 deta hai, aur wahan se wo sirf aage badhta hai: -3500, -1000, -5000, -4000, -5500, -3500. Worst 4 kadmon me -5500 tak neeche jaata hai.

**Time complexity:** O(n). Har din ek baar padha jaata hai aur O(1) kaam karta hai. `n = 2 · 10^5` par ye lagbhag 2 · 10^5 kadam hain, brute force ke lagbhag 2 · 10^10 ke muqaable.

**Space complexity:** input ke alawa O(1), aur agar din padhte-padhte process karo to kul O(1), jaise C reference karta hai.

Dilchasp observations:

- **Minimum negate ki hui values ka maximum hai, negate karke.** `min(sum) = -max(sum of -v)`. Ek algorithm, 2 problems.
- **Ab tak ka profit nuksaan ke liye bekaar bojh hai.** "Negative block faayde ke liye bekaar bojh hai" ki aaine wali tasveer.
- **Acche din sabse bure daur ke andar baith sakte hain.** Wo tab rehte hain jab dono taraf ke nuksaan unki oonchaai se zyada gehre hon.
- **Edge case bhi ulat jaata hai.** Maximum me saare negative `best = 0` todte hain; minimum me saare positive `worst = 0` todte hain.
- **Har line ulto, sirf aakhri nahi.** Aadha ulta Kadane kuch aur nikaalta hai aur kai tests par phir bhi sahi dikhta hai.

Humne kaise test kiya:

- Brute force ne, har daur aazmaakar, har chhota test check kiya.
- Jin tests me har din profit hai, 2 · 10^5 tak, wo `worst = 0` pakadte hain.
- Gehre bure mausam ke andar acche dino wale tests aadha ulta `cur = max(x, cur + x)` pakadte hain.
- -10^9 ke paas wale dino ke daur jinka total -2^31 se neeche jaata hai, wo `int` total pakadte hain.
- Saare negative tests check karte hain ki poora samay jawab ho sakta hai.
- `n = 2 · 10^5` wale lambe tests pakka karte hain ki hal O(n) hai.

Aam galtiyan:

- Worst ko 0 se shuru karna.
- `cur < 0` par naya start, maximum version se copy kiya hua.
- `cur = max(x, cur + x)` rakhna aur sirf aakhri `max` ko `min` karna.
- Totals ko `int` me rakhna.
- Ye sochna ki sabse bure daur me sirf bure din ho sakte hain.

Is chapter ke related problems: `cricket-best-spell` (sabse bade total ke liye wahi algorithm, indexes ke saath), `mandi-best-trade` (rozana badlaavon par Kadane, 0 ki seema ke saath), aur `circular-ring-best-sum` (jahan sabse bura daur chaabi hai: gole par, lipatne wala sabse accha daur total minus beech ka sabse bura daur hai).

Interview follow-ups:

- **Agar ye bhi print karna ho ki sabse bura daur kahan hai to?** Har naye start par start track karo, theek `cricket-best-spell` jaise, sign ulte karke.
- **Agar din ek gola banaayein to?** Tab sabse bura daur ya to lipatta nahi (minimum ke liye seedha Kadane) ya lipatta hai, aur tab wo total minus beech ka sabse accha daur hai. Ye `circular-ring-best-sum` ki aaine wali tasveer hai.
- **Agar sabse bade absolute total wala daur chahiye, faayda ho ya nuksaan?** Dono versions chalao aur bade size wala lo. Har ek O(n) hai.
- **Agar bank theek `k` dino ka sabse bura daur maange to?** Wo fixed window hai: prefix sums ya sliding window, jaise prefix sums chapter me.
- **Agar naye din aate rahein to?** Kadane pehle se online hai: har naya din `cur` aur `worst` ko O(1) me update karta hai.

**Revision card:** agar `cur > 0` to `cur = v[i]`, warna `cur += v[i]`; `worst = min(worst, cur)`; `worst` `v[1]` se shuru; saare profit sabse chhota din dete hain; O(n), O(1), 64-bit.

**Sabse bura daur aaine me Kadane hai: har sign ulto, har comparison ulto, aur edge case bhi ulat jaata hai, to saare positive input wo test ban jaata hai jo 0 se shuru hone wale worst ko pakadta hai.**
