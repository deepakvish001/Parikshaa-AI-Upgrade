## Samasya

**`q` numbers `x` diye hain jinme `|x| ≤ 10^18`, kuch negative. Har ek ke liye uska integer cube root `r` print karo (taaki `r · r · r = x`), ya `NO` agar `x` perfect cube nahi hai.**

```
Input:
3
8
-8
7

Output:
2
-2
NO
```

8, `2 · 2 · 2` hai, to jawab 2 hai. -8, `(-2) · (-2) · (-2)` hai, to jawab -2 hai. 7, `1^3 = 1` aur `2^3 = 8` ke beech hai, aur koi poora number cube karke 7 nahi deta, to NO.

## Samasya samjho

Turant code par mat koodo. Pehle dekhte hain ki ye square root se alag kya hai.

Cube root wo number `r` hai jisme `r · r · r = x`. Square roots ke mukaable 2 baatein nayi hain:

- **Jawab exact hona chahiye.** Hum round nahi karte. Ya to `x` perfect cube hai aur hum uska root print karte hain, ya nahi hai aur hum NO print karte hain.
- **Negative numbers ke cube root hote hain.** Square kabhi negative nahi hota, par cube sign rakhta hai: `(-2)^3 = -8`. To har negative cube ka root negative hai, aur root ka sign hamesha `x` ka sign hai.

Ye doosri baat ek seedha plan deti hai: **`|x|` ka root dhoondho, phir `x` ka sign waapas lagao.** Kyunki `(-r)^3 = -(r^3)`, `x` tabhi cube hai jab `|x|` cube hai, aur roots me sirf sign ka fark hai.

Wo details jo output tay karti hain:

- **`x = 0` cube hai:** `0 · 0 · 0 = 0`, to 0 print karo.
- **`x = 1` aur `x = -1` cubes hain,** 1 aur -1 ke.
- **Non-cube ke liye hum shabd `NO`** capital letters me print karte hain, -1 ya 0 nahi.
- **`x` size me `10^18` jitna bada ho sakta hai,** to use 64 bits chahiye, aur uska root `10^6` tak ho sakta hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read x -> s = |x| -> search r with r^3 == s -> found: print r with the sign of x; not found: NO
```

> **Note:** Jab problem me negative aur positive cases ek doosre ki parchhai hon, to positive case ek baar hal karo aur negative ko uspar map karo. Aakhir me sign ke saath 1 search, 2 searches se sahi karna aasaan hai.

### Input ke baare me sawaal

- Kitni calls? **1 se `4 · 10^4` tak.**
- `x` kitna bada? **`-10^18` se `10^18` tak.** `long long` ya `long` use karo.
- Kya `|x|` surakshit hai? **Haan.** `-10^18`, 64-bit integer ke tal (lagbhag `-9.2 · 10^18`) se bahut door hai, to `-x` overflow nahi karta.

### Output ke baare me sawaal

- Root kitna bada ho sakta hai? **Size me zyada se zyada `10^6`,** kyunki `(10^6)^3 = 10^18`.
- Kya 2 jawab sahi ho sakte hain? **Nahi.** Cube ka theek 1 integer root hota hai.
- Non-cube ke liye kya print karte hain? **`NO`.**

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `8, -8, 7` → `2, -2, NO`.

**Kyun ye example?** Ek positive cube, uski negative parchhai aur positive wale ke theek bagal me ek non-cube. Ye chhote numbers ke saath sign ka niyam aur NO wala case check karta hai.

**Example 2:** `10^18, -10^18, 10^18 - 1, 3375` → `1000000, -1000000, NO, 15`.

**Kyun ye example?** Sabse bade roots, dono sign, aur chhat ke theek neeche ka non-cube. 3375, `15^3` hai, ek chhota cube jise floating-point shortcut galat karta hai, jaisa hum dekhenge.

**Example 3:** `0, 1, -1, -9` → `0, 1, -1, NO`.

**Kyun ye example?** Wo 3 numbers jo khud apne cube root hain, aur ek negative non-cube. 0 sabse aasaani se bhoolne wali value hai.

Chalo `s = 9` (Example 3 ke `x = -9` ka size) ke liye 0 se shuru karke har `r` aazmaate hain:

- `r = 0`: `0^3 = 0 < 9`.
- `r = 1`: `1 < 9`.
- `r = 2`: `8 < 9`.
- `r = 3`: `27 > 9`. Ruko: har baad ka cube aur bhi bada hai.

Koi cube 9 ke barabar nahi tha, aur ek baar cube 9 paar kar le to koi waapas nahi aata, to 9 cube nahi hai. `s = 8` ke liye wahi chaal `r = 2` par `8 = 8` ke saath rukti hai, ek cube. Yahi shabdon me brute force hai: **tab tak upar chalo jab tak cube `s` ke barabar na ho (cube) ya `s` se bada na ho jaaye (cube nahi).**

Observations:

- **`r` badhne par `r^3` badhta hai** (`r ≥ 0` ke liye). To "kya `r^3 ≥ s`?" chhote `r` ke liye false hai aur kisi jagah se true. Ek monotone sawaal, jo binary search ko bas chahiye.
- **Cubes `0, 1, 8, 27, ...` ek sorted list hain.** "Kya `s` cube hai?" matlab "kya `s` us list me hai?", aur jis index par wo baitha hai wahi root hai. To 1 search dono sawaalon ka jawab deta hai: "kya cube hai?" aur "root kya hai?".
- **Root zyada se zyada `10^6` hai,** aur `s ≥ 1` ke liye zyada se zyada `s`. To hum sirf `[0, min(s, 10^6)]` me `r` dhoondhte hain.
- **Cube karna khatarnaak hai.** `(5 · 10^5)^3` pehle hi `1.25 · 10^17` hai, aur `10^9` ke paas ke number ka cube `10^27` hai, 64 bits se bahut aage. Range hume surakshit rakhti hai.

### Brute force

0 se upar chalo:

```
s = |x|
r = 0
while r * r * r < s:
    r = r + 1
if r * r * r == s: print r with the sign of x
else: print NO
```

Ye sahi hai, aur loop hamesha rukta hai, kyunki `r = 10^6` tak `r^3`, `s` tak pahunch jaata hai. Par `10^18` ke paas ke `|x|` ke liye isme `10^6` kadam tak lagte hain, aur `4 · 10^4` calls ke saath ye `4 · 10^10` kadam hain. Bahut dheema.

Hamara `brute.py` ek alag seedha tareeka hai: wo floating-point andaaza `round(s ** (1/3))` leta hai aur phir **use exact integer kadmon se sudhaarta hai** (neeche jab tak cube bahut bada hai, upar jab tak agla cube abhi bhi fit hota hai). Andaaza sirf shuruaat hai; integer kadam jawab ko exact banaate hain. Ye ek accha alag checker hai.

### Optimal

Cubes ko kram me dekho: `0, 1, 8, 27, 64, ...`. Ye `r` se index ki hui ek **sorted list** banate hain, aisi list jo hume kabhi banani nahi padti: index `r` par value `r · r · r` hai. Tab "kya `s` cube hai?" theek lesson ke search ka sawaal hai: "kya `s` is sorted list me hai, aur kis index par?" To hum chapter ka ek template bina badle chalaate hain, `a[mid]` ki jagah `mid^3` ke saath:

```
s = |x|
lo = 0, hi = min(s, 10^6)          // if a root exists, it is in [lo, hi]
answer = NO
while lo <= hi:
    mid = lo + (hi - lo) / 2
    cube = mid * mid * mid
    if cube == s: answer = (x < 0 ? -mid : mid); stop    // found
    if cube < s: lo = mid + 1                             // the root can only be right of mid
    else:        hi = mid - 1                             // the root can only be left of mid
```

**Invariant** lesson wala hi hai: *agar `s` ka integer cube root hai, to wo `lo` aur `hi` ke beech hai*. Kya ye shuru me sach hai? `s` ka root zyada se zyada `s` hai (`s ≥ 1` ke liye `r ≤ r^3`, aur 0 ka root 0 hai), aur zyada se zyada `10^6` hai, kyunki `(10^6)^3 = 10^18 ≥ s`. To `[0, min(s, 10^6)]` use rakhta hai. Har chaal invariant banaaye rakhti hai: jab `mid^3 < s`, har `r ≤ mid` ka cube bahut chhota hai, to root `mid` ke daayein hai; jab `mid^3 > s`, wo `mid` ke baayein hai. Har round `mid` ko khud hata deta hai, to range kam se kam 1 chhoti hoti hai. Agar loop khaali range ke saath khatam ho, `lo = hi + 1`, to invariant kehta hai koi root nahi: NO print karo.

Kyunki `mid ≤ 10^6`, `mid · mid · mid ≤ 10^18`, jo signed 64-bit integer me aata hai. **`hi` ki seema hi hamara overflow-safe compare hai.**

Chalo Example 1 chalaate hain.

`x = 8` ke liye `s = 8`, range `[0, 8]`:

- `mid = 4`. `64 > 8`: `hi = 3`.
- `mid = 1`. `1 < 8`: `lo = 2`.
- `mid = 2`. `8 == 8`: mil gaya. `x` positive hai, to 2 print karo.

`x = -8` ke liye `s = 8`, aur wahi 3 kadam 2 dhoondhte hain. `x` negative hai, to -2 print karo. Hume doosre search ki zaroorat nahi padi.

`x = 7` ke liye `s = 7`, range `[0, 7]`:

- `mid = 3`. `27 > 7`: `hi = 2`.
- `mid = 1`. `1 < 7`: `lo = 2`.
- `mid = 2`. `8 > 7`: `hi = 1`.
- `lo = 2 > hi = 1`: range khaali hai. NO print karo.

`s = 10^18` ke liye range `[0, 10^6]` hai, lagbhag 2^20 numbers, to search me lagbhag 20 kadam lagte hain. Har call 20 kadam, `4 · 10^4` calls: kul 10^6 se kam kadam.

Chalo Example 2 ke `3375` par bhi search chalaate hain, wo cube jo floating point ko gira deta hai. `s = 3375`, aur kyunki `3375 ≤ 10^6`, range `[0, 3375]` hai:

- `mid = 1687`. Uska cube lagbhag `4.8 · 10^9 > 3375`: `hi = 1686`.
- `mid = 843`, phir `421`, phir `210`, phir `104`, phir `51`, phir `25`. Har cube abhi bhi 3375 se bada hai (`25^3 = 15625`), to `hi` girta rehta hai: `hi = 24`.
- `mid = 12`. `12^3 = 1728 < 3375`: `lo = 13`.
- `mid = 18`. `5832 > 3375`: `hi = 17`.
- `mid = 15`. `15^3 = 3375`: mil gaya. 15 print karo.

Is chaal ka har number exact integer hai. Kahin `14.999...` nahi, to cast se kuch kaata nahi ja sakta. Ye bhi dekho ki range 3375 se shuru hui, `10^6` se nahi: chhote `s` ke liye seema `min(s, 10^6)` bas `s` hai, aur search me phir bhi sirf 10 kadam lage.

Sign sambhaalne ka ek aur sahi tareeka hai. Cube karna **saare** integers par monotone hai, negative par bhi: `-3 < -2` aur `-27 < -8`. To tum `[-10^6, 10^6]` me seedha `r` search kar sakte ho jisme `r^3 == x`, bina `|x|` ke. Ye chalta hai, aur `mid = lo + (hi - lo) / 2` ab bhi surakshit hai, kyunki `hi - lo` kabhi negative nahi hota. Hum `|x|` pasand karte hain kyunki wo search ke har number ko non-negative rakhta hai, jisse haath ki chaal aur overflow ka tark aasaan hota hai. Dono tarah baat wahi hai: **sirf badhne wala formula ek sorted list hai jo tum kabhi banaate nahi, aur template use search karta hai.**

> **Note:** Kahin aur tumhe half-open roop mil sakta hai: `while (lo < hi)` aur `hi = mid` se pehla `r` dhoondho jisme `r^3 ≥ s`, phir check karo ki us `r` ka cube `s` hai ya nahi. Jawab wahi aate hain. Ye course 1 template rakhta hai, `lo <= hi`, `mid + 1` aur `mid - 1` wala closed roop, isliye yahan hum uska seedha 3-way roop use karte hain.

**Ye sahi kyun hai?** `r = 0, 1, 2, ...` ke cubes `r^3` strictly badhte hain, to wo bina dohraav ki sorted list hain, aur template sorted list me value theek tab dhoondhta hai jab wo wahan ho. Agar `s` `mid` par mila, to `mid^3 = s` aur `mid` root hai. Agar range khaali ho gayi, to invariant kehta hai `[0, min(s, 10^6)]` ka koi `r` cube karke `s` nahi deta, aur koi root us range ke bahar nahi ho sakta, to `s` cube nahi hai. Sign sahi hai kyunki `(-r)^3 = -(r^3)`.

Ab lalchaane wale galat raaste.

Pehla negatives bhoolna hai: seedha `x` par 0 se upar search karna. `x = -8` ke liye range `[0, -8]` shuru se khaali hai, to wo NO print karta hai. **Lekin ye galat jawab hai!** -8 cube hai. Example 1 ise turant pakadta hai. Seekh: input ki range padho, aur jab usme negatives hon, to poochho ki jawab ke liye unka matlab kya hai.

Doosra `cbrt` hai. Kai bhashaon me ye hai, aur `(long long)cbrt((double)x)` perfect dikhta hai. Hai nahi. Floating-point cube root kam hi exact hota hai: `3375 = 15^3` ke liye ye `14.999999999999998` de sakta hai, aur integer me cast use 14 tak kaat deta hai. Phir `14^3 = 2744 ≠ 3375`, aur program ek asli cube ke liye NO print karta hai. Hamari machine par ye `(10^6)^3` tak ke lagbhag 14% cubes ke saath hota hai, aur bade `x` ke liye `double`, `x` ko exact rakh bhi nahi sakta. Kaatne ki jagah `llround` se round karna chhote numbers ke liye madad karta hai, par `10^18` ke paas input khud pehle se round ho chuka hota hai. Seekh square roots wali hi hai: **exact integer jawab ko exact integer tareeka chahiye.**

> **Note:** Agar kabhi floating-point andaaza use karo, to use andaaza hi maano. Integer checks se sudhaaro: jab tak `r^3 > s` neeche jaao, jab tak `(r + 1)^3 ≤ s` upar jaao. Tab floating point sirf samay le sakta hai, sahi-pan kabhi nahi.

Teesra range hai. `hi = s` sahi upari seema hai, kyunki root kabhi number se bada nahi hota. Par `s = 10^18` ke liye pehla `mid` `5 · 10^17` hai, aur uska cube lagbhag `1.25 · 10^53`. Java me `long` chupchaap ghoom jaata hai aur comparison bekaar ho jaata hai; C++ me signed overflow undefined behaviour hai. Ilaaj `hi = min(s, 10^6)` hai.

**C++: `|x|` par 1 search, aakhir me sign.**

```cpp
long long s = x < 0 ? -x : x;
long long lo = 0, hi = std::min(s, LIMIT);
string ans = "NO";
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    long long cube = mid * mid * mid;
    if (cube == s) { ans = to_string(x < 0 ? -mid : mid); break; }
    if (cube < s) lo = mid + 1;
    else hi = mid - 1;
}
```

`LIMIT` `1000000LL` hai, to `std::min` ke dono taraf `long long` hain.

**Java: wahi.**

```java
long s = x < 0 ? -x : x;
long lo = 0, hi = Math.min(s, LIMIT);
String ans = "NO";
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    long cube = mid * mid * mid;
    if (cube == s) { ans = Long.toString(x < 0 ? -mid : mid); break; }
    if (cube < s) lo = mid + 1;
    else hi = mid - 1;
}
```

Yahan `LIMIT` `1000000L` hai. `x` `in.nextLong()` se padha jaata hai.

## Code likho

Agar search aur sign wali trick saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya `x` 64-bit hai, aur kya `s = |x|` bina overflow ke nikla?
- Kya `hi` `min(s, 10^6)` se shuru hota hai, taaki `mid^3` zyada se zyada `10^18` rahe?
- Kya loop `while (lo <= hi)` hai, aur kya compare 3-way hai: `== s` mil gaya, `< s` par `lo = mid + 1`, `> s` par `hi = mid - 1`?
- Kya khaali range (`lo > hi`) NO par khatam hoti hai?
- Kya root par `x` ka sign waapas laga?
- Kya `x = 0` 0 print karta hai, NO nahi?
- Kya shabd theek `NO` hai?

[[code-tabs]]

Saare 5 programs `|x|` par wahi search chalaate hain. C++, Java aur C 64-bit integers use karte hain, aur unka `mid * mid * mid` kabhi `10^18` paar nahi karta. JavaScript `x` ko `BigInt` ke roop me padhta hai, kyunki saadha number `2^53` se upar ki values exact nahi rakh sakta. Python ke integers kisi bhi size par exact hain. Java `In` reader se padhta hai aur `StringBuilder` se print karta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur 3 searches dekhte hain.

[[visual:cube-round-dry-run]]

8 ke liye search 4, 1 aur 2 aazmata hai aur 2 dhoondh leta hai, jiska cube 8 hai. -8 ke liye wo `s = 8` par bilkul wahi kadam chalta hai, aur sirf print hua sign badalta hai. 7 ke liye wo 3, 1 aur 2 aazmata hai, koi cube 7 ke barabar nahi, aur range khaali ho jaati hai, to NO.

**Time complexity:** O(q · log M) jahan `M = min(|x|, 10^6)`, to har call lagbhag 20 kadam. `4 · 10^4` calls ke liye ye 10^6 se kam kadam hain, jabki upar chalne me `4 · 10^10`.

**Space complexity:** Output ke alawa O(1).

Dilchasp observations:

- **Symmetry kaam aadha karti hai.** `(-r)^3 = -(r^3)`, to `|x|` par 1 search dono sign sambhaalta hai.
- **Badhta hua formula ek sorted list hai.** Seedha search template "kya exact hai?" aur "kya hai?" dono ka jawab saath deta hai. Yahi idea perfect squares aur perfect powers check karta hai.
- **Tight range ek overflow guard hai.** `10^6` root ki aakhri hadd hai, aur wahi `mid^3` ko 64 bits ke andar rakhta hai.
- **`cbrt` aur cast 2 roundings hain.** Library ek baar round karti hai, cast phir kaat ta hai, aur exact cube neeche wale integer par gir sakta hai.
- **0 cube hai.** `hi = 0` wala search ek bhi kadam nahi chalta, aur `0^3 == 0` jawab deta hai.

Humne kaise test kiya:

- Float-andaaza-plus-integer-sudhaar wale brute force ne har chhota test check kiya.
- Negative cubes, samples ke -8 se shuru, sign bhoolne wala search pakadte hain.
- `15^3 = 3375` jaise cubes aur bahut saare random cubes `(long long)cbrt(x)` pakadte hain.
- `10^18` ke paas ki values, cubes aur non-cubes, `hi = |x|` aur uska overflow hota `mid^3` pakadti hain.
- Cubes aur unke padosi `r^3 - 1` aur `r^3 + 1` barabari wala test check karte hain.
- `x = 0, 1, -1` aur dono `±10^18` sire check karte hain.

Aam galtiyan:

- Har negative `x` ke liye NO print karna.
- `cbrt` ya `pow(x, 1.0 / 3)` par bharosa; negative base aur fractional exponent ke saath `pow` to `NaN` bhi deta hai.
- `hi = |x|` se shuru karna aur `mid * mid * mid` overflow karna.
- `<` aur `>` use karna par `==` wala case bhoolna, to search mile hue root par kabhi nahi rukta aur har cube ke liye NO print karta hai.
- 0 ke liye `NO` print karna.
- `x` ko 32-bit `int` me padhna.

Is chapter ke related problems: `floor-square-root` (squares ke liye wahi template, uske last-true roop me, check ki jagah neeche round kiya), `first-second-crossing-target` (aise formula par samay ka search jiski value overflow ho sakti hai), aur `roll-number-lookup` (sorted array par wahi "dhoondho, phir barabari check" idea).

Interview follow-ups:

- **Non-cube ke liye neeche round kiya cube root kaise print karoge?** Jab range khaali hoti hai, `hi` us sabse bade `r` par ruka hota hai jisme `r^3 < s`, aur `lo = hi + 1`. `x ≥ 0` ke liye jawab `hi` hai. Negative `x` ke liye dhyaan do: negative root ko neeche round karna 0 se door jaana hai, to jawab `-lo` hai.
- **Kisi bhi `k` ke liye `k`-th roots ka kya?** Wahi search, jahan `mid^k` baar-baar multiply karke nikalta hai aur product `s` paar karte hi jaldi ruk jaata hai. Wahi jaldi rukna overflow-safe check hai.
- **Agar `|x|` `10^36` tak ho sake?** 128-bit integers ya `BigInteger` use karo, aur `10^12` tak search karo.
- **Numbers ki poori array ko cube ke liye tez kaise test karoge?** Agar numbers chhote hain, to limit tak ke saare cubes ek hash set me pehle se rakh lo. Bade numbers ke liye har number ka search hi sahi auzaar hai.
- **Kya bina kisi multiplication overflow ke cube check kar sakte ho?** Haan: `mid ≥ 1` ke liye integer division se `mid` ko `s / mid / mid` se milao. Ise padhna dheema hai, isliye hum tight seema pasand karte hain.

**Revision card:** `s = |x|`; `[0, min(s, 10^6)]` me `r` par search template, `mid^3` aur `s` ka 3-way compare; mil gaya: `mid` ko `x` ke sign ke saath print karo; khaali range: NO; lagbhag 20 kadam; 64-bit, `cbrt` nahi.

**Exact sawaalon ko exact auzaar chahiye: sign ko alag rakho, aisi range search karo jo overflow na kar sake, aur 3-way compare ko faisla karne do.**
