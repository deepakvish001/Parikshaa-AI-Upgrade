## Samasya

**Ek train `t` poore seconds me `f(t) = a · t · t + b · t` centimetre chalti hai (`1 ≤ a, b ≤ 10^9`). `q` posts me se har ek ke liye, jo doori `T ≤ 10^18` par hai, sabse chhota poora `t ≥ 0` print karo jisme `f(t) ≥ T`.**

```
Input:
2 3 3
0
5
20

Output:
0
1
3
```

Yahan `f(t) = 2t^2 + 3t`, to 0, 1, 2, 3, ... seconds ke baad train 0, 5, 14, 27, ... centimetre par hai. 0 wali post `t = 0` par pahunchi hui hai. 5 wali post theek `t = 1` par pahunchti hai. 20 wali post second 2 (14) aur second 3 (27) ke beech paar hoti hai, to us par ya uske aage ka pehla poora second 3 hai.

## Samasya samjho

Turant code par mat koodo. Pehle dekhte hain ki ye kis tarah ka search hai, aur kahan galat ho sakta hai.

Hamare paas array nahi, ek formula hai. Har poore second `t` ke liye wo batata hai ki train kahan hai. Har post ke liye hume **wo pehla second chahiye jis par train post par ya uske aage ho**. Statement ke 3 shabd details tay karte hain:

- **"sabse chhota"**: hume pehla aisa `t` chahiye, koi bhi nahi.
- **"≥"**: post par theek pahunchna ginta hai. Agar `f(1) = 5` aur post 5 par hai, to jawab 1 hai, 2 nahi.
- **"`t ≥ 0`"**: second 0 allowed hai. `T = 0` wali post train ke chalne se pehle hi pahunchi hui hai.

Bada chhupa khatra numbers ka size hai. Jawab `10^9` jitna bada ho sakta hai (`a = b = 1` aur `T = 10^18` ke saath). Agar hum kabhi `a = 10^9` ke saath `10^9` ke paas ke `t` par `f(t)` nikaalein, to `a · t · t` lagbhag `10^27` hai. Signed 64-bit integer lagbhag `9.2 · 10^18` par ruk jaata hai. **To hum seedha `f(t)` nikaal kar `T` se nahi mila sakte.** Hume aisa check chahiye jo kabhi itna bada number na banaye.

Hal ka dhaancha, hal jaanne se pehle:

```
for every post T: search t in a safe range -> check "f(t) >= T" without overflow -> print the first good t
```

> **Note:** Jab formula me 2 ya 3 inputs ka product ho, to code se pehle uski sabse badi mumkin value likh lo. Yahan wo `10^9 · 10^9 · 10^9 = 10^27` hai. Wo 1 line batati hai ki 64 bits kaafi hain ya nahi, aur yahan nahi hain.

### Input ke baare me sawaal

- `a` aur `b` kitne bade? **1 se `10^9` tak.** Dono positive hain, to train kabhi rukti ya peeche nahi jaati.
- Kitni posts? **1 se `4 · 10^4` tak.**
- Post kitni door? **0 se `10^18` tak.** `T` ko 64 bits chahiye.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan.** `f(10^9) ≥ 10^18 + 10^9 > T`, to har post `t = 10^9` tak pahunch jaati hai.
- Jawab kitna bada ho sakta hai? **`10^9` tak.**
- Kya 2 jawab sahi ho sakte hain? **Nahi.** Sabse chhota `t` unique hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `a = 2, b = 3`, posts `0, 5, 20` → `0, 1, 3`.

**Kyun ye example?** Isme 0 par ek post hai (jawab 0, train ke chalne se pehle), ek post jahan train theek poore second par pahunchti hai (`t = 1` par 5), aur ek post jise train 2 seconds ke beech paar karti hai (20, 14 aur 27 ke beech). Yahi posts ke 3 prakaar hain.

**Example 2:** `a = b = 10^9`, posts `10^18, 1, 2 · 10^9` → `31623, 1, 1`.

**Kyun ye example?** Sabse bade `a` aur `b`. Yahan `f(t)` tez badhta hai, to `10^18` bhi 31623 seconds me pahunch jaata hai. Par laaparwaah search pehle `5 · 10^8` ke aas-paas ka `t` aazmata hai, aur `10^9 · (5 · 10^8)^2` overflow karta hai. `2 · 10^9 = f(1)` wali post phir se theek pahunchna check karti hai.

**Example 3:** `a = b = 1`, posts `2, 3, 7, 10^18` → `1, 2, 3, 10^9`.

**Kyun ye example?** Sabse dheemi train. `f(t) = t^2 + t`, to `10^18` ka jawab sabse bada mumkin hai, `10^9`, kyunki `f(10^9 - 1) = 10^18 - 10^9` bas thoda kam padta hai.

Chalo Example 1 ki 20 wali post ke liye `t = 0` se shuru karke second-dar-second chalte hain:

- `t = 0`: `f = 0 < 20`.
- `t = 1`: `f = 2 + 3 = 5 < 20`.
- `t = 2`: `f = 8 + 6 = 14 < 20`.
- `t = 3`: `f = 18 + 9 = 27 ≥ 20`. Ruko. Jawab 3 hai.

Yahi shabdon me brute force hai. Nateejon ka column dekho: kam, kam, kam, pahunchi, aur har baad ka second bhi pahunchi. **Jawab "kam" ka ek block hain aur phir "pahunchi" ka ek block.** Hume pehla "pahunchi" chahiye.

Observations:

- **`f` sirf badhta hai.** Kyunki `a, b ≥ 1`, `f(t + 1) - f(t) = a · (2t + 1) + b > 0`. Train har second aage chalti hai. To "kya `f(t) ≥ T`?" pehle false, phir true hai, aur true hi rehta hai. Yahi monotone sawaal binary search ko chahiye.
- **Jawab zyada se zyada `min(T, 10^9)` hai.** Kisi bhi `T ≥ 0` ke liye `f(T) = a · T · T + b · T ≥ T`, aur `f(10^9) > 10^18 ≥ T`. Dono seemaayein pehle se "pahunchi" hain, to koi bhi `hi` ho sakti hai.
- **`b · t` surakshit hai, `a · t · t` nahi.** `t ≤ 10^9` ke saath `b · t ≤ 10^18` aur `t · t ≤ 10^18` dono 64 bits me aate hain. Sirf `a` ke saath ka product overflow kar sakta hai.

### Brute force

Har baar 1 second upar chalo:

```
t = 0
while a * t * t + b * t < T:
    t = t + 1
print t
```

Ye banaavat se hi sahi hai: ye pehla `t` lautata hai jo `T` tak pahunchta hai. Par jawab `10^9` ho sakta hai, to 1 post me `10^9` kadam lag sakte hain, aur `4 · 10^4` tak posts hain. Ye `4 · 10^13` kadam hain. Bahut dheema. (C++ ya Java me ye aakhir ke paas overflow bhi karta hai, par samay me wahan tak pahunchta hi nahi.)

Hamara `brute.py` ek alag checker hai. Wo `a t^2 + b t = T` ko quadratic formula se hal karta hai, exact integer square roots (`math.isqrt`) ke saath, asli root ke paas ka poora number andaaze ke roop me leta hai, aur phir andaaze ko exact integer checks se upar ya neeche karta hai jab tak wo pehla sahi second na ho. Binary search se alag, aur exact.

> **Note:** Yahan `double` ke saath quadratic formula lalchaata hai: `t = ceil((-b + sqrt(b^2 + 4aT)) / (2a))`. Par `b^2 + 4aT` lagbhag `4 · 10^27` ho sakta hai, aur `double` sirf lagbhag 16 digits rakhta hai, to nateeja 1 se galat ho sakta hai. Agar formula use karo, to use integer checks se sudhaaro, jaise `brute.py` karta hai.

### Optimal

Chapter ke ek template ke first-true roop se pehla `t` binary search karo jisme `f(t) ≥ T`: jab `mid` sahi ho, use yaad rakho aur pehle wale ke liye baayein dekho; jab kam pade, daayein dekho.

```
lo = 0, hi = min(T, 10^9)        // the answer is in [lo, hi]
ans = hi                          // hi surely reaches T, so it is a safe start
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if reaches(mid):              // mid is good
        ans = mid                 // remember it
        hi = mid - 1              // an earlier good second can only be left of mid
    else:
        lo = mid + 1              // mid is short, and so is everything left of it
print ans
```

Range `[lo, hi]` **closed** hai, aur **invariant** ye hai: `lo` ke baayein ka har `t`, `T` se kam padta hai, `hi` ke daayein ka har `t`, `T` tak pahunchta hai, aur `ans` un daayein walon me pehla hai. Ye shuru me sahi hai: 0 ke baayein kuch nahi, aur `ans = hi` sahi hai, jaisa upar dikhaya. Har round ise banaaye rakhta hai aur `mid` ko khud hata deta hai, to range kam se kam 1 chhoti hoti hai aur loop `lo = hi + 1` par khatam hota hai. Tab har second kam ya sahi pata hai, aur `ans` pehla sahi hai.

> **Note:** Kahin aur tumhe isi search ka half-open roop mil sakta hai: `hi = mid` ke saath `while (lo < hi)`, aur jawab `lo`. Wo wahi second dhoondhta hai. Ye course 1 template rakhta hai, yaad rakhe `ans` wala closed roop, taaki `lo <= hi`, `mid - 1` aur `mid + 1` har problem me same rahein.

Ab problem ka dil: `reaches(t)`, yaani `a · t · t + b · t ≥ T`, **bina overflow ke**. Hum ise 2 kadmon me todte hain.

1. `bt = b · t` nikaalo. Ye zyada se zyada `10^9 · 10^9 = 10^18` hai, to aata hai. Agar `bt ≥ T`, to train sirf `b · t` wale hisse se post tak pahunch chuki hai (aur `a · t · t ≥ 0` bas jodta hai), to true lautao.
2. Warna `need = T - bt` 1 aur `10^18` ke beech hai. Hume tay karna hai ki `a · (t · t) ≥ need` hai ya nahi. `a` se multiply mat karo. Divide karo: poore numbers ke liye `a · X ≥ need` theek tab true hai jab `X ≥ ⌈need / a⌉`. Aur `⌈need / a⌉` integer division me `(need + a - 1) / a` hai. `t · t ≤ 10^18` aata hai, `need + a - 1 ≤ 10^18 + 10^9` aata hai. To `t · t ≥ (need + a - 1) / a` lautao.

Is check ka har number lagbhag `1.000000001 · 10^18` se neeche rehta hai. Kuch overflow nahi hota.

`a · X ≥ need` aur `X ≥ ⌈need / a⌉` ek hi kyun hain? Agar `X ≥ ⌈need / a⌉`, to `a · X ≥ a · ⌈need / a⌉ ≥ need`. Agar `X < ⌈need / a⌉`, to `X ≤ ⌈need / a⌉ - 1 < need / a`, to `a · X < need`. Dono dishaayein sahi hain, to dono, yaani 2 tests, hamesha ek baat kehte hain.

> **Note:** C++ me tum `(__int128)a * t * t + (__int128)b * t >= T` bhi likh sakte ho. 128-bit integer lagbhag `1.7 · 10^38` tak rakhta hai, to `10^27` aaraam se aata hai. Ye chhota hai, par Java me `__int128` nahi hai; wahan `Math.multiplyHigh` ya `BigInteger` chahiye. Division wali trick 64-bit integers wali har bhasha me chalti hai.

Chalo Example 1 ko `f(t) = 2t^2 + 3t` ke saath chalaate hain.

`T = 0` wali post: `hi = min(0, 10^9) = 0`, to range `[0, 0]` hai. `mid = 0`, `f(0) = 0 ≥ 0`, pahunchi: `ans = 0`, `hi = -1`. 0 print karo.

`T = 5` wali post, range `[0, 5]`:

- `mid = 2`. `f(2) = 14 ≥ 5`, pahunchi: `ans = 2`, `hi = 1`.
- `mid = 0`. `f(0) = 0 < 5`, kam: `lo = 1`.
- `mid = 1`. `f(1) = 5 ≥ 5`, theek pahunchi: `ans = 1`, `hi = 0`.
- `lo = 1 > hi = 0`, range khaali hai. `ans = 1` print karo.

`T = 20` wali post, range `[0, 20]`:

- `mid = 10`. `f(10) = 230 ≥ 20`: `ans = 10`, `hi = 9`.
- `mid = 4`. `f(4) = 44 ≥ 20`: `ans = 4`, `hi = 3`.
- `mid = 1`. `f(1) = 5 < 20`: `lo = 2`.
- `mid = 2`. `f(2) = 14 < 20`: `lo = 3`.
- `mid = 3`. `f(3) = 27 ≥ 20`: `ans = 3`, `hi = 2`.
- Range khaali hai. `ans = 3` print karo.

Ab overflow-safe raasta dekhne ke liye Example 2 ke 1 kadam ka check haath se. `a = b = 10^9`, `T = 10^18`, aur maano `mid = 31622`. `bt = 10^9 · 31622 = 31622 · 10^9`, `T` se kam. `need = 10^18 - 31622 · 10^9 = 999968378 · 10^9`. `⌈need / a⌉ = 999968378`. `t · t = 31622^2 = 999950884`, jo kam hai, to nahi pahunchi: `lo = 31623`. `mid = 31623` par `t · t = 1000014129 ≥ 999968377`, to pahunchi. Jawab 31623 hai, aur jo bhi number chhua wo aaraam se 64 bits me aata hai.

**Ye sahi kyun hai?** Poore seconds par `f` strictly badhta hai, to `f(t) ≥ T` jawab se neeche ke `t` ke liye false hai aur jawab se aage true. Template invariant rakhta hai aur `ans` ko pehle true par chhodta hai. Check upar ke 2-kadam tark se theek `f(t) ≥ T` hai. To print hua `t` sabse chhota poora second hai jisme `f(t) ≥ T`.

Ab lalchaane wale galat raaste.

Pehla `f(mid)` ko seedha `long` me nikaalna hai. Example 1 me sab chhota hai, aur ye paas hota hai. **Lekin ye galat jawab hai!** Example 2 me pehla `mid` `5 · 10^8` hai, aur `10^9 · (5 · 10^8)^2 = 2.5 · 10^26`. Java ka `long` bina kisi error ke ghoom jaata hai, "doori" koi be-mel, shayad negative, number ban jaati hai, aur search galat disha me chalta hai. C++ me ye undefined behaviour hai. Seekh: **binary search tabhi chalta hai jab uska check har us `mid` ke liye sahi ho jo wo aazma sakta hai, sirf jawab ke liye nahi.** Bure `mid` pehle aazmaaye jaate hain, jab range abhi chaudi hoti hai.

Doosra `≥` ki jagah `>` hai. "Pehla second jab train post ke aage ho" swaabhaavik lagta hai, to learner `f(t) > T` likhta hai. Example 1 ki 5 wali post par ye 2 jawab deta hai, par train 1 second baad theek 5 par hai. Statement kehta hai pahunchna ginta hai. Statement ka comparison wala shabd do baar padho.

Teesra ghadi ko 1 se shuru karna hai. Lagta hai "pehla second" second 1 hai. Par `t = 0` allowed hai, aur `T = 0` wali post `t = 0` par pahunchi hui hai. `lo = 1` wala search wahan 1 print karta hai.

**C++: search, aur ek overflow-safe check.**

```cpp
bool reaches(long long a, long long b, long long t, long long T) {
    long long bt = b * t;
    if (bt >= T) return true;
    long long need = T - bt;
    return t * t >= (need + a - 1) / a;
}

long long lo = 0, hi = std::min(T, LIMIT), ans = hi;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (reaches(a, b, mid, T)) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

**Java: wahi.**

```java
static boolean reaches(long a, long b, long t, long T) {
    long bt = b * t;
    if (bt >= T) return true;
    long need = T - bt;
    return t * t >= (need + a - 1) / a;
}

long lo = 0, hi = Math.min(T, LIMIT), ans = hi;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (reaches(a, b, mid, T)) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

Dono me `LIMIT` `10^9` hai. Har variable 64-bit hai, `a` aur `b` bhi, taaki `b * t` 64 bits me nikle, chahe `b` khud `int` me aa jaata.

## Code likho

Agar search aur check saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya `a`, `b`, `T` aur `t` sab 64-bit hain, taaki `b * t` aur `t * t` 64-bit products hon?
- Kya `hi` `min(T, 10^9)` se, `ans` `hi` se, aur `lo` 0 se shuru hota hai?
- Kya loop `while (lo <= hi)` hai, sahi `mid` par `ans = mid; hi = mid - 1` aur warna `lo = mid + 1` ke saath?
- Kya `reaches` jaise hi `b * t ≥ T` ho, true lautata hai?
- Kya ceiling `(need + a - 1) / a` likhi hai, aur kya `t * t` ko `≥` se milaaya?
- Kya search ka comparison `≥ T` (pahunchi) hai, `> T` nahi?
- Kya `T = 0` 0 print karta hai?
- Kya `a · t · t` kabhi 64 bits me nahi nikala jaata?

[[code-tabs]]

Saare 5 programs har post ke liye wahi search chalaate hain. C++, Java aur C 2-kadam wala check use karte hain, to koi value lagbhag `10^18` paar nahi karti. Python ke integers kisi bhi size par exact hain, isliye Python seedha `f(mid)` nikaalta hai. JavaScript isi wajah se `BigInt` use karta hai. Java `In` reader se padhta hai aur `StringBuilder` se print karta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur 3 searches dekhte hain.

[[visual:metro-post-dry-run]]

0 wali post ko 1 kadam chahiye, `t = 0` par. 5 wali post 2, 0 aur 1 aazmaati hai aur 1 par tikti hai, jahan train theek post par hai. 20 wali post 10, 4, 1, 2 aur 3 aazmaati hai aur 3 par tikti hai.

**Time complexity:** O(q · log M) jahan `M = min(T, 10^9)`, to har post lagbhag 30 kadam. `4 · 10^4` posts ke liye ye lagbhag `1.2 · 10^6` kadam hain, jabki second-dar-second chalne me `4 · 10^13` tak.

**Space complexity:** Output ke alawa O(1).

Dilchasp observations:

- **Monotone formula sorted array jitna hi accha hai.** Binary search ko sirf "false, phir true" chahiye. Yahan "array" `f(0), f(1), f(2), ...` hai, aur hum use kabhi banaate nahi.
- **Check har `mid` ke liye surakshit hona chahiye, sirf jawab ke paas nahi.** Pehle `mid` sabse extreme hote hain.
- **Multiply ki jagah divide karo.** `a · X ≥ need`, `X ≥ ⌈need / a⌉` ban jaata hai, aur overflow chala jaata hai. Ye trick har us product ke liye chalti hai jo overflow kar sakta hai.
- **Jaldi nikalna bhi ek guard hai.** `b · t ≥ T` hote hi true lautana check ko us hisse se pehle rok deta hai jo bada ho sakta hai.
- **"≥" aur "t ≥ 0" 2 alag off-by-one jaal hain.** Ek theek pahunchne par jawab hilaata hai, doosra `T = 0` par.

Humne kaise test kiya:

- Quadratic-formula-plus-integer-sudhaar wale brute force ne har chhota test check kiya.
- Poore `t` ke liye theek `f(t)` par posts, aur unke padosi `f(t) ± 1`, `≥` ki jagah `>` pakadte hain.
- `a = b = 10^9` aur bade `T` wale tests saadhe `long` check ko pehle `mid` values par overflow karwaate hain.
- `T = 0` par posts `t = 1` se shuru hone wala search pakadti hain.
- `T = 10^18` ke saath `a = b = 1` sabse bada jawab, `10^9`, deta hai aur range ki chhat check karta hai.
- Bade `a` aur chhote `b` wale tests, aur ulte, formula ke dono hisse check karte hain.

Aam galtiyan:

- `a * t * t + b * t` ko 64 bits me nikaalna.
- `f(t) > T` use karna.
- `t = 1` se shuru karna.
- `10^9` ki chhat ke bina `hi = T` use karna; tab bade `T` ke liye `t * t` khud overflow kar sakta hai.
- Ceiling ko `need / a` (floor) likhna, jo kuch aise `t` maan leta hai jo thoda kam padte hain.
- Integer sudhaar ke bina `double` me quadratic formula par bharosa.

Is chapter ke related problems: `floor-square-root` (`f(t) = t · t` ke saath wahi search, jahan sirf tight range check ko surakshit rakhti hai), `exact-cube-check` (cubes ke saath wahi), aur `first-faulty-bulb-batch` (wahi "pehla true" search, par formula ki jagah G aur B ki string par).

Interview follow-ups:

- **Agar `a` 0 ho sake?** Tab `f(t) = b · t`, ab bhi badhta hua, aur jawab `⌈T / b⌉` hai. Search ab bhi chalta hai, par check me `a` se division par dhyaan do; `a = 0` par use chhod do.
- **Agar `b` negative ho sake?** Tab train pehle peeche jaati hai, aur shuru me `f` monotone nahi. Tumhe pehle mudne ki jagah dhoondhni hogi (jahan `f` sabse chhota hai), phir uske baad sirf badhte hisse me search karna hoga.
- **Agar har post ke apne `a` aur `b` hon?** Kuch nahi badalta: search waise bhi har post ke liye chalta hai.
- **Agar samay poore seconds na hon?** Tab real numbers par ek tay ginti ke kadam (maano 100) search karo, ya quadratic formula dhyaan se use karo. Ye chapter poore numbers tak rehta hai.
- **`__int128` ya `BigInteger` se check kaise karoge?** Poora `f(t)` bade type me nikaalo aur milao. Padhne me aasaan hai, par dheema, aur har jagah nahi milta.

**Revision card:** `[0, min(T, 10^9)]` me pehla `t` jisme `f(t) ≥ T` (sahi: `ans = mid`, `hi = mid - 1`; warna `lo = mid + 1`); check `bt = b · t`, agar `bt ≥ T` to true, warna `t · t ≥ (T - bt + a - 1) / a`; `≥`, 0 se shuru; har post lagbhag 30 kadam.

**Binary search utna hi sahi hai jitna uska check: sawaal ko monotone banao, aisi range chuno jisme jawab pakka ho, aur pakka karo ki check search ke kisi bhi `mid` par overflow na kare.**
