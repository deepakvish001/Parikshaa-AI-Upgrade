## Samasya

**Ek bandh ke sections ki oonchai `h[1..n]` aur `B` sandbags diye hain, jahan ek bag ek section me ek layer jodta hai. Wo sabse badi oonchai `x` dhoondho ki zyada se zyada `B` bags se har section kam se kam `x` ooncha ban sake. Sections neeche nahi kiye ja sakte, aur bags bach sakte hain.**

```
Input:
5 60
4 7 2 9 30

Output:
20
```

4 neeche wale sections ko 20 layer tak uthane me `16 + 13 + 18 + 11 = 58` bags lagte hain, aur 30 wale section ko koi nahi chahiye. Oonchai 21 me `17 + 14 + 19 + 12 = 62` bags lagte, jitne hain usse 2 zyada.

## Samasya samjho

Chalo bandh par khade logon ki tarah sochte hain. Nadi ko average oonchai se koi matlab nahi. Wo **sabse neeche** wale point se aati hai. To bas bags rakhne ke baad ka sabse neecha section maayne rakhta hai, aur hum use jitna ho sake utna ooncha chahte hain. Ye lesson ka pattern **"maximise the minimum"** hai.

Bags kahan jaane chahiye? Hamesha neeche wale sections par. Sample 1 me 30 wale section par bag kuch nahi badalta, kyunki wo section baakiyon se pehle hi bahut upar hai. Agar hum ek target oonchai `x` tay kar lein, to plan apne aap tay ho jaata hai: `x` se neeche ke har section ko theek `x - h[i]` bags milte hain, aur `x` ya usse oonche har section ko koi nahi. Plan tab chalta hai jab total zyada se zyada `B` ho.

Ye raha Sample 1 kuch targets ke liye:

| x | 4 | 7 | 2 | 9 | 30 | bags needed | fits in 60? |
|---|---|---|---|---|---|---|---|
| 9 | 5 | 2 | 7 | 0 | 0 | 14 | yes |
| 18 | 14 | 11 | 16 | 9 | 0 | 50 | yes |
| 20 | 16 | 13 | 18 | 11 | 0 | 58 | yes |
| 21 | 17 | 14 | 19 | 12 | 0 | 62 | no |

30 wala column har row me 0 rehta hai: ooncha section kabhi chhua nahi jaata, aur wo apni oonchai baakiyon ko nahi de sakta.

> **Note:** Bags bach sakte hain. Sample 1 me jawab 60 me se 58 bags use karta hai. Aakhri 2 bags kahin bhi ja sakte hain, par wo 4 neeche wale sections ko ek layer aur nahi utha sakte, aur unme se sirf kuch ko uthane se sabse neecha section nahi uthta.

Hal ka dhaancha, hal jaane se pehle:

```
read n, B and h[1..n] -> find the largest x with bagsNeeded(x) <= B -> print x
```

### Input ke sawaal

- Kitne sections? **1 se 10^5 tak.**
- Section kitna ooncha? **1 se 10^9 layer tak.**
- Kitne bags? **0 se 10^18 tak.** `B` ko padhne ke liye hi 64-bit type chahiye.
- Kya sections ki oonchai same ho sakti hai? **Haan.** Barabar neeche wale sections ko saath me bags chahiye.
- Kya oonchaiyan sorted hain? **Nahi,** aur check ko sorted nahi chahiye.
- Kya har bag use karna zaroori hai? **Nahi.** Bags bach sakte hain, to sawaal "zyada se zyada `B` bags" hai, kabhi "theek `B`" nahi.
- Kya ek bag sections me baanta ja sakta hai? **Nahi.** Ek bag ek section me ek poori layer jodta hai.

### Output ke sawaal

- Kya print hota hai? **1 number,** sabse neeche wale section ki oonchai.
- Sabse chhota possible jawab kya hai? **`min(h)`,** jab koi bag nahi, ya itne kam ki saare sabse neeche wale sections saath na uth sakein.
- Sabse bada? `10^9` ke 1 section aur `B = 10^18` ke saath har bag usi par jaata hai: `10^18 + 10^9`. **Jawab ko 64 bits chahiye.**
- Check me bags ki ginti kitni badi ho sakti hai? `10^18` ke paas ke target par har section ko lagbhag `10^18` bags chahiye, aur unme se `10^5` jud kar lagbhag `10^23` bante hain. **Ye 64 bits me bhi nahi aata,** to check ko jaldi rukna padega.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch cases haath se dekhte hain.

**Example 1:** Sample 1, oonchaiyan `4 7 2 9 30`, `B = 60` → `20`.

**Kyun ye example?** Isme ek ooncha section, 30, hai jise kabhi chhua nahi jaata. Jo bhi idea bags ko saare sections par "barabar" baant-ta hai, ya saari oonchaiyon ka average leta hai, wo yahan galat hota hai. Ye 60 me se 58 bags use karta hai, to jawab wahan nahi hai jahan bags theek khatam hote hain.

**Example 2:** oonchaiyan `3 5 4`, `B = 9` → `7`.

**Kyun ye example?** Jawab sabse oonche section se upar hai. 9 bags ke saath saare 3 sections 5 ke paar ja sakte hain. Jo hal sirf sabse oonche section tak search karta hai wo jawab ko 5 par kaat deta hai.

**Example 3:** oonchaiyan `1 1000000000`, `B = 10^18` → `500000000500000000`.

**Kyun ye example?** Bahut bade numbers. Jawab, bags ki gintiyan aur `B` sab ko 64 bits chahiye, aur lagbhag `10^18` ka target laaparwaah jod ko overflow kar deta hai. Pehle section ko lagbhag `5 · 10^17` bags chahiye, aur doosre ko bhi.

**Example 4:** oonchaiyan `5 5 5`, `B = 2` → `5`.

**Kyun ye example?** 2 bags 2 sections utha sakte hain, par teesra 5 par hi rehta hai, to sabse neecha section nahi badalta. Barabar oonchaiyon ko saath me bags chahiye, aur "aadha" uthaana bekaar hai.

Chalo Example 1 haath se karte hain, target ko step dar step badhaate hue.

- `x = 2`: 2 se neeche kuch nahi, 0 bags.
- `x = 4`: sirf 2 wale section ko 2 bags chahiye.
- `x = 7`: `3 + 0 + 5 = 8` bags (4 aur 2 wale sections).
- `x = 9`: `5 + 2 + 7 + 0 = 14`.
- `x = 18`: `14 + 11 + 16 + 9 = 50`.
- `x = 20`: `16 + 13 + 18 + 11 = 58`. Fit hota hai.
- `x = 21`: `62`. Bahut zyada. To jawab 20 hai.

9 ke upar `x` ka har step 4 bags aur leta hai, kyunki 4 sections target se neeche hain. 30 ke upar ye har step 5 leta. Jaise jaise zyada sections target se neeche aate hain, har step ki keemat badhti hai, par total kabhi neeche nahi jaata.

Observations:

- **Zaroori bags `x` ke saath sirf badhte hain.** Ek section ke liye `max(0, x - h[i])` kabhi nahi ghatta jab `x` badhta hai. Jod bhi kabhi nahi ghatta.
- **To pahunchne layak oonchaiyan ek block banati hain:** `min(h), min(h) + 1, ..., A` chalti hain, aur `A + 1, ...` nahi. Jawab `A` hai.
- **Ek target check karna aasaan hai:** `n` subtractions aur ek jod, O(n).
- **Range bahut badi hai:** `10^18` targets tak, par binary search ke sirf lagbhag 60 steps.

**Pehle ek galat raasta.** "Aakhir me saare sections barabar hain, to jawab `(h[1] + ... + h[n] + B) / n` hai." Sample 1 ke liye ye `(52 + 60) / 5 = 22` hai. **Lekin ye galat jawab hai!** Oonchai 22 ko `18 + 15 + 20 + 13 = 66` bags chahiye, 60 se zyada. 30 wala section 22 par neeche nahi aata, to uski 8 extra layers average me ginti hain par kisi ki madad nahi karti. **Seekh: average tabhi sahi hai jab har section ek hi level par khatam ho. Ooncha section apni oonchai rakhta hai, to bags section dar section gino.**

**Doosra galat raasta.** "Sabse neecha section kabhi sabse oonche se upar nahi ja sakta, to `hi = max(h)`." Example 2 par search `3..5` me chalti hai aur 5 jawab deti hai. **Lekin ye galat jawab hai!** Jawab 7 hai: 9 bags ke saath har section sabse oonche ke paar jaata hai. **Seekh: `hi` pakka pahunch se bahar ho ya pakka sabse accha possible ho. Yahan wo `min(h) + B` hai: sabse neeche wale section ko akele hi `x - min(h)` bags chahiye, to `min(h) + B` se upar koi `x` nahi chal sakta.**

### Brute force

Kahaani ek greedy sujhaati hai: bags ek ek karke rakho, har ek us section par jo abhi sabse neecha hai. Min-heap sabse neecha section `O(log n)` me deta hai.

```
heap = all heights
repeat B times:
    v = pop the lowest
    push v + 1
print the lowest in the heap
```

Ye sahi hai: jo bag sabse neeche wale section par nahi, wo minimum nahi utha sakta, aur sabse neeche wale ko bag pehle chahiye. Ek chhota exchange argument ise pakka karta hai. Bags ki koi bhi best placement lo. Agar wo kabhi aise section par bag rakhti hai jo us waqt sabse neecho me nahi, to wo bag sabse neeche wale section par le jao: sabse neecha section uthta hai ya wahin rehta hai, aur jawab tay karne wala koi section neeche nahi jaata. Ye move dohraane se koi bhi best placement greedy wali ban jaati hai, to greedy bhi best hai. Par ye `B` heap steps karta hai, aur `B` `10^18` ho sakta hai. `10^9` bags bhi kai seconds lete.

Ek aur brute force targets `x = min(h), min(h) + 1, ...` try karta hai aur har baar bags nikaalta hai, pehle na fit hone wale par rukta hai. Ye `O((answer - min(h)) · n)` hai. Hamare ek test me jawab lagbhag `10^13` hai, 10^5 sections ke saath: lagbhag `10^18` steps, kisi bhi time limit se bahut aage.

Barbaadi kahan hai? Heap ek ek bag chalta hai, aur scan ek ek layer. Par "target `x` ke liye kitne bags" **kisi bhi** `x` ke liye O(n) me nikal sakta hai. Hume bas sahi targets poochhne hain.

### Optimal

Sawaal ko ek decision me badlo.

**Decision sawaal:** "Kya zyada se zyada `B` bags se har section kam se kam `x` ooncha ho sakta hai?"

```
bagsNeeded(x) = sum of max(0, x - h[i]) over all sections
ok(x) = bagsNeeded(x) <= B
```

**Check monotone kyun hai.** Ek chalne wala target `x` lo aur ek neecha target `y < x`. Har section ko `y` ke liye zyada se zyada utne bags chahiye jitne `x` ke liye: agar use `x - h[i]` chahiye the, to ab `y - h[i]` ya 0 chahiye. To `bagsNeeded(y) ≤ bagsNeeded(x) ≤ B`. **Agar `x` chalta hai, to har neecha target chalta hai**, aur agar `x` fail hota hai, to har ooncha target fail hota hai:

```
x:      min(h)  ...   A    A+1  ...  min(h)+B+1
ok(x):  yes     ...  yes   no   ...  no
```

Hume **aakhri yes** chahiye: hamare template ka "last true" roop.

**lo aur hi chunna.** `lo = min(h)`: 0 bags ke saath har section pehle se kam se kam `min(h)` hai, to ye target hamesha chalta hai. `hi = min(h) + B`: target `x` tak pahunchne ke liye sabse neeche wale section ko akele `x - min(h)` bags chahiye, to koi bhi `x > min(h) + B` pakka fail hota hai. Aur `hi` jawab ho sakta hai, jab sirf 1 section ho, to wo range me hona chahiye. Dono 64 bits me aate hain: `hi ≤ 10^9 + 10^18`. Hum `ans = lo` se shuru karte hain, kyunki `lo` hamesha chalta hai.

**Check me cap.** Ye wo problem hai jahan cap aadat nahi, zaroorat hai. `5 · 10^17` ke paas ke `mid` par (`B = 10^18` ke saath pehla probe), har neeche wale section ko lagbhag `5 · 10^17` bags chahiye, aur aise 19 sections hi `2^63 - 1 ≈ 9.2 · 10^18` ke paar chale jaate hain. To check **total `B` ke paar jaate hi** jodna rok deta hai: us point par hume pata hai ki jawab "no" hai. Tab total zyada se zyada `B` plus ek term hai, `10^18 + 10^18 + 10^9` se neeche, jo surakshit hai.

**C++.**

```cpp
long long bagsNeededUpTo(const vector<long long>& h, long long x, long long B) {
    long long need = 0;
    for (long long v : h) {
        if (v < x) {
            need += x - v;
            if (need > B) return need;   // already too many: stop
        }
    }
    return need;
}

// in main: "last true", the largest x with bagsNeededUpTo(x) <= B
long long low = *min_element(h.begin(), h.end());
long long lo = low, hi = low + B;
long long ans = low;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (bagsNeededUpTo(h, mid, B) <= B) {
        ans = mid;
        lo = mid + 1;
    } else {
        hi = mid - 1;
    }
}
```

**Java.**

```java
static long bagsNeededUpTo(long[] h, long x, long B) {
    long need = 0;
    for (long v : h) {
        if (v < x) {
            need += x - v;
            if (need > B) return need;   // already too many: stop
        }
    }
    return need;
}

// in main: "last true", the largest x with bagsNeededUpTo(x) <= B
long lo = low, hi = low + B;
long ans = low;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (bagsNeededUpTo(h, mid, B) <= B) {
        ans = mid;
        lo = mid + 1;
    } else {
        hi = mid - 1;
    }
}
```

Template module wala hi hai: closed range, `while (lo <= hi)`, `mid = lo + (hi - lo) / 2`, aur "last true" ke liye `ans = mid; lo = mid + 1`. Yahan `lo + hi` lagbhag `2 · 10^18` tak ja sakta hai, jo abhi bhi 64 bits me aata hai, par `lo + (hi - lo) / 2` limit ke paas bhi nahi jaata.

Chalo Example 1 chalate hain, `h = 4 7 2 9 30`, `B = 60`, to `lo = 2` aur `hi = 62`:

| lo | hi | mid | bags needed | fits? | then |
|---|---|---|---|---|---|
| 2 | 62 | 32 | 108 | no | hi = 31 |
| 2 | 31 | 16 | 42 | yes | ans = 16, lo = 17 |
| 17 | 31 | 24 | 74 | no | hi = 23 |
| 17 | 23 | 20 | 58 | yes | ans = 20, lo = 21 |
| 21 | 23 | 22 | 66 | no | hi = 21 |
| 21 | 21 | 21 | 62 | no | hi = 20 |

Ab `lo = 21 > hi = 20`, aur loop `ans = 20` ke saath rukta hai. **6 checks.** `mid = 32` par 30 wale section ko bhi 2 bags chahiye: `28 + 25 + 30 + 23 + 2 = 108`. Cap ke saath 32 ka check teesre section ke baad ruk jaata hai, jab total `28 + 25 + 30 = 83` 60 ke paar jaata hai.

Example 2, `h = 3 5 4`, `B = 9`: `lo = 3`, `hi = 12`. `mid = 7` ko `4 + 2 + 3 = 9` chahiye, yes, `lo = 8`. `mid = 10` ko 18 chahiye, no. `mid = 8` ko 12 chahiye, no, aur loop 7 ke saath khatam hota hai, sabse oonche section se upar, jaisa hona chahiye.

Example 3 bade numbers dikhata hai. `lo = 1` aur `hi = 1 + 10^18`. Pehla `mid` `500000000000000001` hai, jise `500000000000000000 + 499999999000000001 = 999999999000000001` bags chahiye: `10^18` se bas thoda kam, to fit hota hai, aur `lo` beech ke paar uchhal jaata hai. Agla `mid` `750000000000000001` hai aur use `1499999999000000001` bags chahiye, `B` se zyada, to `hi` neeche aata hai. Har probe `10^18` ki range ko aadha karta hai, aur lagbhag 60 ke baad range ek hi oonchai hai: `500000000500000000`. Is run ka har number `2^31` se upar hai, aur bags ki gintiyan lagbhag `1.5 · 10^18` tak jaati hain, 64-bit limit ka chhatha hissa. 2 sections ke saath ye abhi bhi surakshit hai; 20 sections ke saath nahi hota, aur theek isi ke liye cap hai.

**Template ka kaunsa roop?** Loop se pehle yes/no line likho, jaise humne upar kiya. Agar yes pehle aate hain aur no baad me, to jawab **aakhri** yes hai: "last true", `ans = mid; lo = mid + 1`. Har "maximise the minimum" problem ka yahi roop hai: ooncha lakshya mushkil hai. Agar no pehle aate hain, jaise "minimise the maximum" problems me (sabse chhoti capacity, sabse chhota samay), to jawab **pehla** yes hai: `ans = mid; hi = mid - 1`. Dono ko milaane se crash nahi hota; ye chupchaap block ka galat siraa lauta deta hai, aksar khud `lo` ya `hi`.

**Jawab sahi kyun hai?** Template ek vaada nibhata hai: `ans` ek chalne wala target hai, `lo` se neeche ka har target ya to zyada se zyada `ans` hai ya chalta hai, aur `hi` se upar ka har target fail hota hai. Shuru me `ans = lo = min(h)` chalta hai aur `min(h) + B` se upar sab fail hota hai. `mid` par yes `ans = mid` karta hai aur `lo` ko uske aage le jaata hai. `mid` par no ka matlab hai ki `mid` se upar ka har target fail hota hai (monotone!), to `hi = mid - 1` surakshit hai. Jab `lo > hi`, `ans` aakhri chalne wala target hai.

**Keemat dikhti kaisi hai.** `bagsNeeded(x)` ko `x` ke saamne draw karo. `min(h)` se neeche ye 0 hai. Phir ye seedhe tukdon me badhta hai: target se neeche `c` sections ke saath `x` ka har step `c` bags aur leta hai. Har section ki oonchai par slope 1 se badhta hai. Ye ek line hai jo upar ki taraf mudti hai par kabhi neeche nahi jaati. Jawab aakhri `x` hai jahan ye line abhi bhi zyada se zyada `B` hai. Sample 1 me slope 9 se 30 tak 4 hai, aur `x = 20` par `14 + 4 · 11 = 58`.

**Complexity, chapter ke tareeke se.** **log(range) × check.** Range me `B + 1` targets hain, zyada se zyada lagbhag `10^18`, to lagbhag 60 checks. Har check O(n) hai. Kul lagbhag `60 · 10^5 = 6 · 10^6` steps.

> **Note:** Yahi search aksar half-open likhi jaati hai, `while (lo < hi)` aur `mid = lo + (hi - lo + 1) / 2` ke saath taaki `lo = mid` hamesha ke liye loop na kare. Ye sahi hai, par `+ 1` ek jaal hai, aur ye module har jagah ek hi template use karta hai: `ans` ke saath closed range.

## Code likho

Code se pehle sanity checks:

- Kya check `need <= B` hai, `need < B` nahi? Theek `B` bags use karna allowed hai.
- Kya target par ya usse upar ke sections 0 jodte hain, koi negative number nahi?
- Kya `lo = min(h)` aur `hi = min(h) + B` hai, `max(h)` nahi?
- Kya `ans` `min(h)` se shuru hota hai, jo hamesha chalta hai?
- Kya `B`, oonchaiyan, `lo`, `hi`, `mid` aur total 64-bit hain?
- Kya total `B` ke paar jaate hi rukta hai?

**JavaScript ke baare me.** Targets aur bags ki gintiyan lagbhag `10^18` tak jaati hain, `2^53` se kahin aage, to JavaScript reference sab kuch `BigInt` me rakhta hai. Ye plain numbers se dheema hai, par `10^5` steps ke 60 checks phir bhi limit ke kaafi andar chalte hain.

**Python ke baare me.** Python ke integers overflow nahi hote, to reference `sum(x - v for v in h if v < x)` se poora jod karta hai aur use cap nahi chahiye. `if` me `x` ya usse oonche sections ko chhod dena `max(0, x - v)` jaisa hi hai.

**Brute force se test karo.** Hamara brute force binary search bilkul use nahi karta: wo oonchaiyan sort karta hai aur unhe neeche se paani ki tarah bharta hai, `c` sabse neeche wale sections ko saath me agli oonchai tak uthata hai jab tak bags chalein, phir bache hue barabar baant deta hai. Kyunki ye alag tareeka hai, iske saamne stress test mazboot hai: 10 tak sections aur 100 tak bags wale random inputs average formula aur `hi = max(h)` ko kuch hi tries me pakad lete hain. Wo overflow nahi pakdenge, jise `10^18` ke paas ka `B` chahiye; isiliye hidden tests me aise cases hain.

**Overflow dikhta kaisa hai.** Ek hidden test me `10^6` tak ki oonchai wale 10^5 sections aur `B = 10^18` hain. Sahi jawab `10000000501689` hai. Ek Java version jo har `x - h[i]` bina cap ke jodta hai `871065255161066717` print karta hai. Pehle probes par, `5 · 10^17` ke paas, asli total lagbhag `5 · 10^22` hai, jo 2^64 ke paar wrap hota hai, negative ya chhota nikalta hai, aur check "fit hota hai" kehta hai. Phir search aise target tak chadh jaati hai jahan koi budget nahi pahuncha sakta.

**Kisi bhi jawab par do jaldi checks.** Search ke baad do baatein sach honi chahiye, aur test harness har random input par inhe assert kar sakta hai. Pehli, `bagsNeeded(ans) ≤ B` aur `bagsNeeded(ans + 1) > B`: jawab fit hota hai, aur ek layer aur nahi. Doosri, `min(h) ≤ ans ≤ (h[1] + ... + h[n] + B) / n`. Pehle galat raaste ka average jawab nahi hai, par ek sachchi upper limit hai: agar har section kam se kam `ans` hai, to kul oonchai kam se kam `n · ans` hai, aur kul oonchai zyada se zyada purana total plus `B` hai. Jab koi hal kisi input par inme se koi baat todta hai, to tumhe ek bug aur ek chhota failing case ek saath mil gaya.

[[code-tabs]]

Saare 5 versions ek hi kaam karte hain: oonchaiyan padho, sabse neechi dhoondho, "last true" ke saath `min(h)..min(h) + B` search karo, aur bags O(n) me gino ek total ke saath jo `B` ke paar jaate hi ruk jaaye.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain aur dekhte hain ki oonchaiyon ki range 20 par kaise band hoti hai.

[[visual:bandh-level-dry-run]]

6 checks 32, 16, 24, 20, 22 aur 21 try karte hain. Oonchai 16 aur 20 60 bags me fit hoti hain; 32, 24, 22 aur 21 nahi. Fit hone wali aakhri oonchai 20 hai.

**Time complexity:** O(n · log B). Search lagbhag `log2(10^18) ≈ 60` targets try karti hai, aur har check O(n) hai. `n = 10^5` ke liye ye lagbhag `6 · 10^6` simple steps hain.

**Space complexity:** oonchaiyon ke liye O(n).

Dilchasp observations:

- **Maximise the minimum = last true.** "Sabse neecha section jitna ho sake ooncha ho" ban jaata hai "kya har section `x` tak pahunch sakta hai?", aur us sawaal ka jawab jawab tak yes hai.
- **Target plan tay karta hai.** `x` fix hone ke baad chunne ko kuch nahi: `x` se neeche ke har section ko theek `x - h[i]` milta hai. Isiliye check ek seedha jod hai, apni alag search nahi.
- **Oonche sections muft hain.** Wo keemat me 0 jodte hain, aur baakiyon ki madad nahi kar sakte. Average formula ye bhool jaata hai.
- **hi sabse kamzor point se.** Akela sabse neecha section jawab ko `min(h) + B` tak seemit karta hai.
- **Yahan cap zaroori hai.** `10^18` ke `10^5` terms ka jod 64 bits me nahi rakha ja sakta, to check ko jawab pata chalte hi rukna padta hai.

Humne kaise test kiya:

- Paani bharne wale brute force ne har chhota test check kiya.
- `B = 0` check karta hai ki jawab `min(h)` hai, tab bhi jab sabse neechi oonchai do baar aaye.
- `n` bags ke saath, aur `n - 1` bags ke saath, barabar oonchaiyan check karti hain ki aadha uthaana bekaar hai.
- Bahut oonche sections ke paas neeche sections average formula ko pakadte hain.
- Sabse oonche section ke paar jaane layak bags `hi = max(h)` ko pakadte hain.
- 10^5 neeche sections ke saath `10^18` ke paas ka `B` bina cap ke jod ko pakadta hai.
- `B = 10^18` ke saath 1 section sabse bada jawab deta hai, `10^18 + 10^9`.
- `5 · 10^9` aur upar ke `B` ke saath 10^5 sections bags ek ek karke rakhne ko pakadte hain.

Aam galtiyan:

- Average `(sum + B) / n` lena.
- Sirf sabse oonche section tak search karna.
- `x` se oonche sections ke liye bhi `x - h[i]` jodna, jo bags ghata deta hai.
- Bina cap ke, ya 32-bit type me jodna.
- `need < B` use karna, jo aakhri bag barbaad karta hai.

Is chapter ki related problems: `stall-spacing-for-cows` (ek aur "maximise the minimum", greedy placing check ke saath), `raise-the-middle-marks` (isi tarah ka budget check, par sirf marks ke upar wale aadhe hisse ko `x` tak pahunchna hai) aur `level-the-grain-sacks` (vajan jodne ki jagah boriyon ke beech khiskaana, sabse badi ko minimise karne ke liye).

Interview follow-ups:

- **Kya ye bina binary search ke ho sakta hai?** Haan: oonchaiyan sort karo aur unhe neeche se paani ki tarah bharo, jaise hamara brute force karta hai, O(n log n) me. Binary search on the answer ko sahi likhna aasaan hai aur ye tab bhi chalta hai jab check itna simple na ho.
- **Agar ek bag 1 ki jagah `w` layers jode?** Tab section `i` ko `ceil((x - h[i]) / w)` bags chahiye. Check `x` me abhi bhi monotone hai, to wahi search chalti hai.
- **Agar har section ki bag ki apni keemat ho?** Target `x` ki keemat `price[i] · max(0, x - h[i])` ka jod ban jaati hai. Abhi bhi monotone, abhi bhi binary search, aur cap aur bhi zaroori.
- **Agar bags sirf `k` chune hue sections par ja sakein?** Tab baaki sections me sabse neecha jawab ko seemit karta hai. Poochho ki sections kaise chune jaate hain; problem badal jaati hai.
- **Agar hume best oonchai tak pahunchne wale sabse kam bags bhi chahiye?** Wo bas `bagsNeeded(answer)` hai, search ke baad ek aur O(n) pass.

**Revision card:** decision `sum of max(0, x - h[i]) <= B`; monotone kyunki ooncha target kabhi kam bags nahi maangta; `min(h)..min(h) + B` par "last true", shuru me `ans = min(h)` ke saath; 64-bit total jo `B` ke paar jaate hi ruk jaaye; O(n) ke lagbhag 60 checks.

**Sabse kamzor hisse ko maximise karne ke liye ek level fix karo aur poochho ki sab kuch us tak laane me kitna lagta hai: agar keemat level ke saath sirf badhti hai, to binary search wo sabse ooncha level dhoondh leta hai jiski keemat tum chuka sakte ho.**
