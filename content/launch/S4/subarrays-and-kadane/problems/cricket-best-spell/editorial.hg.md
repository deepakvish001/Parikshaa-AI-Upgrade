## Samasya

**`n` overs ki net values `v[1..n]` di hain (kuch negative ho sakti hain). Lagaatar overs ka wo block dhoondho jiska total sabse bada hai. Wo total, uska pehla over `l` aur aakhri over `r` print karo. Tie par sabse chhota `l`, phir sabse chhota `r` print karo.**

```
Input:
8
3 -5 4 -1 2 -6 5 1

Output:
6 7 8
```

Over 3 se over 5 tak ka spell `4 - 1 + 2 = 5` deta hai, jo accha lagta hai. Par over 7 aur 8 ka total `5 + 1 = 6` hai, aur koi doosra block isse behtar nahi. To hum total 6, pehla over 7 aur aakhri over 8 print karte hain.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki "spell" kya hai, aur theek kya print karna hai.

Spell **lagaatar overs ka ek block** hai: over `l`, over `l + 1`, aur aise hi over `r` tak. Ye ek **subarray** hai: items ek doosre ke bagal me hain, apne kram me, beech me koi gap nahi. Ye subsequence se alag hai, jisme hum overs chhod sakte hain, aur subset se bhi, jahan kram bhi maayne nahi rakhta. Agar overs chhod sakte, to jawab aasan hota: har positive over le lo. Kyunki spell me gap nahi hota, 2 acche runs ke beech ka ek bura over ek asli faisla hai: ya to unhe jodne ke liye uski keemat chukao, ya sirf 1 taraf rakho.

Wo details jo output tay karti hain:

- **Spell me kam se kam 1 over hota hai.** Total 0 wala khaali spell allowed nahi. Statement ki ye sabse zaroori line hai.
- **Values negative ho sakti hain.** Agar har over negative hai, to jawab sabse kam bura akela over hai, aur wo ek negative number hai.
- **Hum 3 numbers print karte hain:** total, phir `l`, phir `r`. Total sahi karna kaam ka sirf ek tihaai hai.
- **Tie sabse chhote `l` ko jaata hai, phir sabse chhote `r` ko.** Yaani saare best spells me se hume wo chahiye jo sabse pehle shuru ho, aur agar kai usi over se shuru hon, to unme sabse chhota.
- **Overs 1 se gine jaate hain.**

Kitne spells hain? Har `l` ke liye `r` ke `n - l + 1` vikalp hain, to kul `n + (n - 1) + ... + 1 = n · (n + 1) / 2`. `n = 8` par ye 36 spells hain. `n = 2 · 10^5` par lagbhag `2 · 10^10`. Ye number yaad rakhna.

Hal ka dhaancha, hal jaanne se pehle:

```
read v -> look at spells l..r -> keep the largest total (smallest l, then smallest r) -> print total l r
```

> **Note:** Code se pehle poochho: "Kya jawab khaali ho sakta hai?" Yahan statement kehta hai ki spell me kam se kam 1 over hai. Yahi ek vaakya tay karta hai ki tumhara best 0 se shuru hoga ya ek asli value se, aur yahi is problem me wrong answer ki sabse aam wajah hai.

### Input ke baare me sawaal

- Kitne overs? **1 se 2 · 10^5 tak.** `n = 1` allowed hai; tab ikloota spell wahi over hai.
- Ek value kitni badi? **-10^9 se 10^9 tak.** Negative, zero aur positive sab allowed hain.
- Ek total kitna bada ho sakta hai? **Size me `n · 10^9 = 2 · 10^14` tak.** Iske liye 64-bit type chahiye: C++ me `long long`, Java me `long`. 10^9 ke 3 overs bhi 3 · 10^9 banate hain, jo `int` me nahi aata.
- Kya values sorted hain? **Nahi.** Wo match ke kram me hain, aur kram maayne rakhta hai.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan.** Har akela over ek spell hai.
- Kya total negative ho sakta hai? **Haan,** jab har over negative ho.
- Kya total 0 ho sakta hai? **Haan,** jaise jab har over 0 ho, ya jab best ek akela 0 wala over ho.
- Kya kai output sahi ho sakte hain? **Nahi.** Tie ka niyam theek 1 spell chunta hai.

Chhote sawaal, par har ek code badalta hai: 64-bit type, best ki shuruaati value, aur theek kab hum start ko aage badhaate hain.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 8`, values `3 -5 4 -1 2 -6 5 1` → `6 7 8`.

**Kyun ye example?** Isme 2 jagah running total negative ho jaata hai, to acche hal ko 2 baar "naye sire se shuru" karna padta hai. Sabse accha spell bilkul aakhir me hai, aur beech me ek lalchaane wala spell hai (over 3 se 5, total 5) jo baad me haar jaata hai. Ye itna chhota hai ki dimaag me ho jaaye.

**Example 2:** `n = 5`, values `-4 -2 -7 -2 -3` → `-2 2 2`.

**Kyun ye example?** Har over negative hai. Sabse accha spell -2 wala ek akela over hai, aur 2 overs tie hain: over 2 aur over 4. Jawab negative hai. Jo hal apna best 0 se shuru karta hai wo yahan total 0 print karta hai, aur kisi spell ka total 0 nahi.

**Example 3:** `n = 6`, values `2 -2 1 2 -5 1` → `3 1 4`.

**Kyun ye example?** Over 3 se 4 ka total 3 hai, aur over 1 se 4 ka bhi, kyunki over 1 aur 2 milkar theek 0 dete hain. Tie ka niyam sabse chhota `l` chahta hai, to jawab over 1 se 4 hai. Ye example tay karta hai ki jab running total theek 0 ho tab hum kya karte hain.

Chalo Example 1 par index 0 se shuru karte hain, seedhe tareeke se. Pehla over `l` fix karo aur spell ko har baar 1 over badhao, running sum ke saath:

- `l = 1`: totals 3, -2, 2, 1, 3, -3, 2, 3. Sabse bada 3 hai, pehli baar `r = 1` par.
- `l = 2`: totals -5, -1, -2, 0, -6, -1, 0. Sabse bada 0 hai.
- `l = 3`: totals 4, 3, 5, -1, 4, 5. Sabse bada 5 hai, pehli baar `r = 5` par.
- `l = 4`: totals -1, 1, -5, 0, 1. Sabse bada 1 hai.
- `l = 5`: totals 2, -4, 1, 2. Sabse bada 2 hai.
- `l = 6`: totals -6, -1, 0. Sabse bada 0 hai.
- `l = 7`: totals 5, 6. Sabse bada 6 hai, `r = 8` par.
- `l = 8`: total 1.

Sabme sabse accha 6 hai, `l = 7` aur `r = 8` ke saath. Yahi shabdon me brute force hai: har start, har end, best rakho.

Observations:

- **Sabse accha spell kahin bhi ho sakta hai,** to har over kam se kam ek baar padhna padega. O(n) neeche ki seema hai.
- **Over `i` par khatam hone wala spell over `i` plus over `i - 1` par khatam hone wala spell hai,** ya sirf akela over `i`.
- **Negative prefix kabhi madad nahi karta.** `l = 1` par over 2 ke baad total -2 hai. Jo bhi spell over 1 se shuru hokar over 2 ke aage jaata hai, wo over 3 se shuru hue usi spell se 2 kam hai. To jaise hi running total negative ho, start aage koodna chahiye.
- **Theek 0 wala prefix total nahi badalta,** par `l` badalta hai. Use rakhne se chhota `l` milta hai, jo tie ka niyam chahta hai.

### Brute force

Seedha tareeka har `l` aazmata hai, aur har ek ke liye `r` ko running sum ke saath badhata hai.

```
best = v[1], bestL = 1, bestR = 1
for l = 1 to n:
    total = 0
    for r = l to n:
        total = total + v[r]
        if total > best: best = total, bestL = l, bestR = r
print best, bestL, bestR
```

Ye saaf sahi hai. Ye har spell dekhta hai. Ye unhe `l` ke kram me, aur har `l` ke liye `r` ke kram me dekhta hai, aur best ko sirf tab badalta hai jab total **strictly bada** ho. To sabse bade total tak pahunchne wala pehla spell wo hai jiska `l` sabse chhota hai, aur unme `r` sabse chhota. Theek yahi tie ka niyam hai.

Ye kitna dheema hai? Ye `n · (n + 1) / 2` spells dekhta hai, running sum ki wajah se har ek O(1) me. `n = 2 · 10^5` par ye lagbhag **2 · 10^10 jod** hain. Tez C++ bhi lagbhag 10^9 seedhe kadam per second karta hai, to isse lagbhag 20 second chahiye, aur limit 1 second hai. (Lesson ka pehla version, jo har spell ko shuru se jodta hai, O(n^3) hai aur bahut bura.) Chhote tests par brute force accha checker hai, aur yahi hamara `brute.py` hai.

> **Note:** "Har `r` ke liye spell phir se jodo" O(n^3) hai, "har `l` ke liye running sum rakho" O(n^2) hai. Pehle brute force likhna aur phir poochhna "main kya do baar nikaal raha hoon?" hi agla kadam dhoondhne ka tareeka hai.

### Optimal

Chalo observations use karte hain. Start fix karne ki jagah **end** fix karo. Maan lo `cur` us spell ka sabse bada total hai jo theek current over `i` par khatam hota hai, aur `s` wo over hai jahan wo spell shuru hota hai.

Over `i` par khatam hone wala spell in 2 me se ek hai:

- akela over `i`, total `v[i]`, ya
- over `i - 1` par khatam hone wala spell, plus over `i`. Unme sabse accha `cur + v[i]` hai.

To naya `cur` `v[i]` aur `cur + v[i]` me se bada wala hai. Dono me `v[i]` hai, to faisla sirf purane `cur` par nirbhar hai:

```
if cur < 0:  cur = v[i], s = i        // start fresh: the old block only drags us down
else:        cur = cur + v[i]         // extend: the old block helps, or costs nothing
```

Yahi **Kadane's algorithm** hai: har over par, "naye sire se shuru karo ya aage badhao". Har over ke baad hum `cur` ko ab tak ke best se milaate hain aur, agar wo strictly bada hai, to `best = cur`, `l = s`, `r = i` likh lete hain.

Naye start par `s` ko kyun badalna zaroori hai? Kyunki ab `cur` us spell ko batata hai jo over `i` par shuru hota hai. Agar `cur` reset karo par `s` ko waise hi chhod do, to total sahi hai aur print hua `l` ek purane block ki taraf ishaara karta hai jiska isse koi lena-dena nahi.

Jab `cur` theek 0 ho tab hum aage kyun badhaate hain? Dono vikalp same total dete hain, `v[i]`. Aage badhane se pehla start `s` bana rehta hai; naye sire se shuru karne par wo `i` par chala jaata. Tie ka niyam sabse chhota `l` chahta hai, to 0 par hum aage badhaate hain. Isiliye test `cur < 0` hai, `cur <= 0` nahi.

Chalo Example 1 chalaate hain. Values `3 -5 4 -1 2 -6 5 1` hain.

- Over 1: `cur = 3`, `s = 1`. Best 3, over 1 se 1.
- Over 2: `cur = 3 ≥ 0`, to aage badhao: `cur = 3 - 5 = -2`. Behtar nahi.
- Over 3: `cur = -2 < 0`, to naye sire se shuru: `cur = 4`, `s = 3`. Behtar: best 4, over 3 se 3.
- Over 4: aage badhao, `cur = 3`. Behtar nahi.
- Over 5: aage badhao, `cur = 5`. Behtar: best 5, over 3 se 5.
- Over 6: aage badhao, `cur = -1`. Behtar nahi.
- Over 7: `cur = -1 < 0`, naye sire se shuru: `cur = 5`, `s = 7`. Best ke barabar, bada nahi, to best over 3 se 5 hi rehta hai.
- Over 8: aage badhao, `cur = 6`. Behtar: best 6, over 7 se 8.

Hum `6 7 8` print karte hain, brute force jaisa hi. Over 7 dekho: uska `cur` 5 best ke barabar hai, aur hum purana spell 3 se 5 rakhte hain, kyunki uska `l` chhota hai. Phir over 8 dono ko hara deta hai.

Ab Example 3, `2 -2 1 2 -5 1`, jahan 0 maayne rakhta hai:

- Over 1: `cur = 2`, `s = 1`. Best 2, over 1 se 1.
- Over 2: aage badhao, `cur = 0`.
- Over 3: `cur = 0` negative nahi hai, to aage badhao: `cur = 1`, `s` 1 hi rehta hai. Behtar nahi.
- Over 4: aage badhao, `cur = 3`. Behtar: best 3, over 1 se 4.
- Over 5: aage badhao, `cur = -2`.
- Over 6: naye sire se shuru, `cur = 1`, `s = 6`. Behtar nahi.

Hum `3 1 4` print karte hain. Agar restart ka test `cur <= 0` hota, to over 3 naye sire se shuru hota, aur hum `3 3 4` print karte.

**Ye sahi kyun hai?** `i` par induction se: over `i` ke baad, `cur` over `i` par khatam hone wale spell ka sabse bada total hai, aur `s` sabse chhota start hai jo wahan pahunchta hai. Over 1 ke liye ye sach hai. Over `i` ke liye, wahan khatam hone wala har spell ya to akela over `i` hai ya over `i - 1` par khatam hone wala spell plus over `i`, aur doosri kism me sabse accha `cur + v[i]` hai start `s` ke saath. Hum bada wala chunte hain, aur tie par (purana `cur = 0`) chhote start wala. Har spell kahin na kahin khatam hota hai, to sabse accha spell saare `i` par sabse accha `cur` hai. Sirf strictly bade total par badalne se wo pehla `i` bana rehta hai jo maximum tak pahunchta hai. Check kar sakte ho ki koi baad ka end same total ke saath chhota start nahi rakh sakta: uske liye pehle end ke baad ek 0-sum block chahiye, aur tab pehla end pehle hi usme aage badh chuka hota. Brute force har chhote test par sahmat hai.

Ab lalchaane wale galat raaste.

Pehla textbook wala "0 par reset" roop hai:

```
best = 0, cur = 0
for each over: cur += v[i]; best = max(best, cur); if cur < 0: cur = 0
```

Example 1 par ye abhi bhi 6 dhoondh leta hai. **Lekin ye galat jawab deta hai!** Example 2 par har over negative hai, `cur` kabhi 0 se upar nahi jaata, aur `best` 0 hi rehta hai. Program total 0 print karta hai, jo khaali spell ka total hai, aur statement khaali spell mana karta hai. Seekh: maximum ki shuruaati value ek asli ummeedwaar honi chahiye. `best` ko `v[1]` se shuru karo, `l = r = 1` ke saath.

Doosra galat raasta naye start par `s = i` bhoolna hai. Total sahi hai, to program har us test ko paas karta hai jo sirf total check karta hai. Example 1 par ye `6 1 8` print karta hai: sahi total, par pehla over us block ka jo bahut pehle chhod diya gaya. Jab problem "kahan" poochhe, to "kahan" ko aise case par test karo jisme best spell se pehle kam se kam 1 naya start ho.

Teesra galat raasta `int` hai. Java me `int cur` chupchaap wrap hota hai: 10^9 ke 3 overs 3 · 10^9 dete hain, jo ek negative number ban jaata hai, aur sabse accha spell kho jaata hai. C++ me signed overflow undefined hai, jo aur bura hai. `long long` ya `long` use karo.

> **Note:** Jo 3 numbers hum print karte hain wo 3 alag lines se aate hain: `best` comparison se, `r` loop index se, `l` `s` se, jo sirf naye start par badalta hai. Har line ko apna test chahiye, aur sirf total wala test unme se sirf 1 check karta hai.

**C++: start aur end ke saath Kadane.**

```cpp
long long cur = v[1];
int s = 1;
long long best = v[1];
int bl = 1, br = 1;
for (int i = 2; i <= n; i++) {
    if (cur < 0) { cur = v[i]; s = i; }   // start fresh, move s
    else cur += v[i];                     // extend, also on cur == 0
    if (cur > best) { best = cur; bl = s; br = i; }
}
cout << best << " " << bl << " " << br << "\n";
```

**Java: wahi `long` ke saath.**

```java
long cur = v[1];
int s = 1;
long best = v[1];
int bl = 1, br = 1;
for (int i = 2; i <= n; i++) {
    if (cur < 0) { cur = v[i]; s = i; }   // start fresh, move s
    else cur += v[i];                     // extend, also on cur == 0
    if (cur > best) { best = cur; bl = s; br = i; }
}
System.out.println(best + " " + bl + " " + br);
```

Array `v` me `n + 1` dabbe hain taaki over `i` `v[i]` ho. Values `in.nextLong()` se padho, ya kam se kam unhe `long` me jodo.

## Code likho

Agar upar ka safar saaf hai, to ye hissa chhota hai. Ye problem tumhe khaali file deta hai, to padhna aur print karna bhi khud likhna hai. Pehle sanity checks:

- Kya tum `n` padhte ho, phir theek `n` values?
- Kya `cur` aur `best` 64-bit hain?
- Kya `best` `v[1]` se `l = r = 1` ke saath shuru hota hai, 0 se nahi?
- Kya naya start `cur < 0` par hai, aur kya wo `cur = v[i]` aur `s = i` dono set karta hai?
- Kya comparison `>` hai, taaki tie par pehla spell rahe?
- Kya print hue overs 1-based hain?

[[code-tabs]]

Saare 5 programs values padhte hain, `cur` aur `s` rakhte hain, sirf `cur < 0` par naye sire se shuru karte hain, aur best ko sirf strictly bade total par badalte hain. C++, Java aur C 64-bit integers use karte hain. JavaScript numbers 2^53 tak, lagbhag 9 · 10^15, exact hain, to 2 · 10^14 ke totals safe hain. Java input ek chhote `BufferedReader` reader se padhta hai, kyunki `Scanner` se 2 · 10^5 numbers dheeme hote. Dekho code kitna chhota hai: asli kaam 2 niyamon me tha, "negative ho to naye sire se shuru karo" aur "uske saath start bhi badlo".

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur over-dar-over `cur`, `s` aur best ko badalte dekhte hain.

[[visual:spell-dry-run]]

Running total 3, -2 jaata hai, phir over 3 par naya start 4, 3, 5, -1 deta hai, phir over 7 par naya start 5 aur 6 deta hai. Best over 1 se 1 se, 3 se 3, phir 3 se 5, aur aakhir me 7 se 8 par jaata hai.

**Time complexity:** O(n). Har over ek baar padha jaata hai aur O(1) kaam karta hai. `n = 2 · 10^5` par ye lagbhag 2 · 10^5 kadam hain, brute force ke lagbhag 2 · 10^10 ke muqaable.

**Space complexity:** input ke alawa O(1). Hum sirf `cur`, `s`, `best`, `l` aur `r` rakhte hain. Asal me values padhte-padhte hi process ho sakti hain, bina kisi array ke, jaise C reference karta hai.

Dilchasp observations:

- **End fix karo, start nahi.** Over `i` par khatam hone wala sabse accha spell sirf over `i - 1` par khatam hone wale sabse acche spell par nirbhar hai. Isse 2 · 10^10 spells 2 · 10^5 faislon me badal jaate hain.
- **Negative block bekaar ka bojh hai.** Jo bhi spell use dhota hai wo uske bina behtar hota, to hum use chhod dete hain.
- **0 wala block muft hai.** Wo total nahi badalta, to tie ka niyam faisla karta hai; yahan wo kehta hai use rakho.
- **Best ek asli spell se shuru hona chahiye.** Saari values negative hon to 0 ek nakli total hai.
- **Har print hue number ko apna test chahiye.** Total, `l` aur `r` code ki alag lines se aate hain.

Humne kaise test kiya:

- Brute force ne, har spell aazmaakar, har chhota test check kiya.
- Jin tests me har over negative hai, 2 · 10^5 tak, wo `best = 0` pakadte hain.
- Jin tests me sabse accha spell ek ya zyada naye starts ke baad shuru hota hai, wo kabhi na badalne wala `s` pakadte hain.
- 10^9 ke paas wale overs ke spells jinka total 2^31 paar karta hai, wo `int` total pakadte hain.
- Chhoti values se bane tests jinme kai 0-sum tukde hain, aur `2 -2 3` jaise haath ke cases, `cur <= 0` par naya start aur tie ki doosri galtiyan pakadte hain.
- `n = 2 · 10^5` wale lambe tests pakka karte hain ki hal O(n) hai.

Aam galtiyan:

- Best ko 0 se shuru karna, to saare negative input par 0 print hota hai.
- `s` badle bina `cur` reset karna.
- `cur <= 0` par naya start, jo tie par `l` ko baad me le jaata hai.
- Best badalte waqt `>=` use karna, jo tie par baad wale spell par chala jaata hai.
- Totals ko `int` me rakhna.
- 0-based overs print karna.

Is chapter ke related problems: `mandi-best-trade` (wahi "naye sire se shuru karo ya aage badhao" idea, din-dar-din price ke badlaav par), `worst-loss-stretch` (sabse bade ki jagah sabse chhote total ke liye Kadane), aur `longest-best-stretch` (phir se best total, ek alag tie niyam ke saath: sabse lamba spell).

Interview follow-ups:

- **Agar khaali spells allowed hote to?** Tab jawab kabhi 0 se neeche nahi hota, aur `best` ko 0 se shuru karna sahi ho jaata. Hamesha poochho ki tumhare paas kaunsa version hai.
- **Agar overs ek gol ghera banaate, to spell aakhri over se pehle par lipat sakta?** Ya to sabse accha spell lipatta nahi (seedha Kadane), ya lipatta hai, aur tab wo total minus beech ka sabse bura block hai. Wo `circular-ring-best-sum` hai.
- **Agar spell kam se kam `k` overs lamba hona chahiye to?** Kadane ko prefix sum ke saath jodo: aakhri `k` overs zaroori hain, aur unse pehle ka hissa theek pehle khatam hone wala sabse accha spell hai, ya kuch nahi. Wo `best-stretch-min-length-k` hai.
- **Agar tie ka niyam sabse lamba spell maangta to?** Tab 0 wala block hamesha rakhna chahiye, aur barabar totals me baad wala end jeet ta. Wo `longest-best-stretch` hai.
- **Agar kai query ranges ke andar sabse accha spell chahiye to?** Uske liye ek segment tree chahiye jo har tukde ke liye uska total, sabse accha prefix, sabse accha suffix aur sabse accha block rakhe. Wo course me aage aata hai.

**Revision card:** `cur` aur uska start `s` rakho; agar `cur < 0` to `cur = v[i]`, `s = i`, warna `cur += v[i]`; agar `cur > best` to `best`, `l = s`, `r = i` likho; `best` ko `v[1]` se shuru karo; O(n), O(1), 64-bit.

**Kadane har over par poochha gaya ek hi sawaal hai, "naye sire se shuru karun ya aage badhaun?", aur jawab hai "sirf tab naye sire se shuru karo jab beeta hua negative ho", aur har baar aisa karte waqt start index bhi badlo.**
