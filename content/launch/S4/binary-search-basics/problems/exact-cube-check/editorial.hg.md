## Samasya

**`q` numbers `x` diye hain jinme `|x| ≤ 10^18`, kuch negative. Har ek ke liye uska integer cube root `r` print karo (taaki `r · r · r = x`), ya `NO` agar `x` perfect cube nahi hai.**

```
Input:
3
8
-8
9

Output:
2
-2
NO
```

8, `2 · 2 · 2` hai, to jawab 2 hai. -8, `(-2) · (-2) · (-2)` hai, to jawab -2 hai. 9, `2^3 = 8` aur `3^3 = 27` ke beech hai, aur koi poora number cube karke 9 nahi deta, to NO.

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
read x -> s = |x| -> find r with r^3 >= s, the smallest -> if r^3 == s: print r with the sign of x, else NO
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

**Example 1:** `8, -8, 9` → `2, -2, NO`.

**Kyun ye example?** Ek positive cube, uski negative parchhai aur positive wale ke theek bagal me ek non-cube. Ye chhote numbers ke saath sign ka niyam aur NO wala case check karta hai.

**Example 2:** `10^18, -10^18, 10^18 - 1, 3375` → `1000000, -1000000, NO, 15`.

**Kyun ye example?** Sabse bade roots, dono sign, aur chhat ke theek neeche ka non-cube. 3375, `15^3` hai, ek chhota cube jise floating-point shortcut galat karta hai, jaisa hum dekhenge.

**Example 3:** `0, 1, -1, -9` → `0, 1, -1, NO`.

**Kyun ye example?** Wo 3 numbers jo khud apne cube root hain, aur ek negative non-cube. 0 sabse aasaani se bhoolne wali value hai.

Chalo `s = 9` (`x = 9` ka size) ke liye 0 se shuru karke har `r` aazmaate hain:

- `r = 0`: `0^3 = 0 < 9`.
- `r = 1`: `1 < 9`.
- `r = 2`: `8 < 9`.
- `r = 3`: `27 ≥ 9`. Ruko.

Pehla `r` jiska cube 9 tak pahunchta hai 3 hai, par `27 ≠ 9`, to 9 cube nahi hai. `s = 8` ke liye wahi chaal `r = 2` par `8 = 8` ke saath rukti hai, ek cube. Yahi shabdon me brute force hai: **pehle `r` tak chalo jisme `r^3 ≥ s`, phir check karo ki barabar hai ya nahi.**

Observations:

- **`r` badhne par `r^3` badhta hai** (`r ≥ 0` ke liye). To "kya `r^3 ≥ s`?" chhote `r` ke liye false hai aur kisi jagah se true. Ek monotone sawaal, jo binary search ko bas chahiye.
- **Agar `s` cube hai, to uska root pehla `r` hai jisme `r^3 ≥ s`.** Agar nahi, to wo pehla `r` aage nikal jaata hai, aur uska cube `s` se strictly bada hai. To 1 search aur 1 comparison dono sawaalon ka jawab dete hain: "kya cube hai?" aur "root kya hai?".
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

Hum chapter ke ek template se pehla `r` dhoondhte hain jisme `r^3 ≥ s`:

```
s = |x|
lo = 0, hi = min(s, 10^6)          // hi^3 >= s already
while lo < hi:
    mid = lo + (hi - lo) / 2
    if mid * mid * mid >= s: hi = mid       // mid is big enough, the answer is mid or before it
    else:                    lo = mid + 1   // mid is too small
r = lo
if r * r * r == s: answer = (x < 0 ? -r : r)
else: answer = NO
```

**Invariant**: `lo` se neeche ke har `r` me `r^3 < s`, aur `hi` se aage ke har `r` me `r^3 ≥ s`. Kya shuru me `hi` sach me kaafi bada hai? Agar `s ≤ 10^6`, to `hi = s`, aur har `s ≥ 0` ke liye `s^3 ≥ s`. Agar `s > 10^6`, to `hi = 10^6`, aur `(10^6)^3 = 10^18 ≥ s`. Dono case me haan. Jab loop khatam hota hai, `lo` pehla `r` hai jisme `r^3 ≥ s`.

Kyunki `mid ≤ 10^6`, `mid · mid · mid ≤ 10^18`, jo signed 64-bit integer me aata hai. **`hi` ki seema hi hamara overflow-safe compare hai.**

Chalo Example 1 chalaate hain.

`x = 8` ke liye `s = 8`, range `[0, 8]`:

- `mid = 4`. `64 ≥ 8`: `hi = 4`.
- `mid = 2`. `8 ≥ 8`: `hi = 2`.
- `mid = 1`. `1 < 8`: `lo = 2`.
- `lo == hi == 2`. `2^3 = 8 = s`, ek cube. `x` positive hai, to 2 print karo.

`x = -8` ke liye `s = 8`, aur wahi 3 kadam `r = 2` dete hain. `x` negative hai, to -2 print karo. Hume doosre search ki zaroorat nahi padi.

`x = 9` ke liye `s = 9`, range `[0, 9]`:

- `mid = 4`. `64 ≥ 9`: `hi = 4`.
- `mid = 2`. `8 < 9`: `lo = 3`.
- `mid = 3`. `27 ≥ 9`: `hi = 3`.
- `r = 3`, par `27 ≠ 9`. NO print karo.

`s = 10^18` ke liye range `[0, 10^6]` hai, lagbhag 2^20 numbers, to search me lagbhag 20 kadam lagte hain. Har call 20 kadam, `4 · 10^4` calls: kul 10^6 se kam kadam.

Chalo Example 2 ke `3375` par bhi search chalaate hain, wo cube jo floating point ko gira deta hai. `s = 3375`, aur kyunki `3375 ≤ 10^6`, range `[0, 3375]` hai:

- `mid = 1687`. Uska cube lagbhag `4.8 · 10^9 ≥ 3375`: `hi = 1687`.
- `mid = 843`, phir `421`, phir `210`, phir `105`, phir `52`, phir `26`. Har cube abhi bhi kam se kam 3375 hai (`26^3 = 17576`), to `hi` girta rehta hai: `hi = 26`.
- `mid = 13`. `13^3 = 2197 < 3375`: `lo = 14`.
- `mid = 20`. `8000 ≥ 3375`: `hi = 20`. Phir `mid = 17` (`4913`, `hi = 17`), `mid = 15` (`3375 ≥ 3375`, `hi = 15`), `mid = 14` (`2744 < 3375`, `lo = 15`).
- `r = 15`, aur `15^3 = 3375`. 15 print karo.

Is chaal ka har number exact integer hai. Kahin `14.999...` nahi, to cast se kuch kaata nahi ja sakta. Ye bhi dekho ki range 3375 se shuru hui, `10^6` se nahi: chhote `s` ke liye seema `min(s, 10^6)` bas `s` hai, aur search ab bhi sirf lagbhag 12 kadam hai.

Sign sambhaalne ka ek aur sahi tareeka hai. Cube karna **saare** integers par monotone hai, negative par bhi: `-3 < -2` aur `-27 < -8`. To tum `[-10^6, 10^6]` me seedha `r` search kar sakte ho: pehla `r` jisme `r^3 ≥ x`, bina `|x|` ke. Ye chalta hai, aur `mid = lo + (hi - lo) / 2` ab bhi surakshit hai, kyunki `hi - lo` kabhi negative nahi hota. Hum `|x|` pasand karte hain kyunki wo search ke har number ko non-negative rakhta hai, jisse haath ki chaal aur overflow ka tark aasaan hota hai. Dono tarah baat wahi hai: **aisa sawaal dhoondho jo pehle false, phir true ho, aur badlaav ki jagah search karo.**

**Ye sahi kyun hai?** "Kya `r^3 ≥ s`?" `r` ke 0 se badhne par pehle false, phir true hai. Template pehle true par khatam hota hai, jo `s` ka upar round kiya integer cube root hai. Agar `s` cube hai, to wo theek uska root hai, aur `r^3 == s`. Agar `s` cube nahi hai, to `(r - 1)^3 < s < r^3`, koi poora number cube karke `s` nahi deta, aur `r^3 ≠ s`. Sign sahi hai kyunki `(-r)^3 = -(r^3)`.

Ab lalchaane wale galat raaste.

Pehla negatives bhoolna hai: seedha `x` par 0 se upar search karna. `x = -8` ke liye range khaali hai, search 0 lautata hai, aur `0 ≠ -8`, to wo NO print karta hai. **Lekin ye galat jawab hai!** -8 cube hai. Example 1 ise turant pakadta hai. Seekh: input ki range padho, aur jab usme negatives hon, to poochho ki jawab ke liye unka matlab kya hai.

Doosra `cbrt` hai. Kai bhashaon me ye hai, aur `(long long)cbrt((double)x)` perfect dikhta hai. Hai nahi. Floating-point cube root kam hi exact hota hai: `3375 = 15^3` ke liye ye `14.999999999999998` de sakta hai, aur integer me cast use 14 tak kaat deta hai. Phir `14^3 = 2744 ≠ 3375`, aur program ek asli cube ke liye NO print karta hai. Hamari machine par ye `(10^6)^3` tak ke lagbhag 14% cubes ke saath hota hai, aur bade `x` ke liye `double`, `x` ko exact rakh bhi nahi sakta. Kaatne ki jagah `llround` se round karna chhote numbers ke liye madad karta hai, par `10^18` ke paas input khud pehle se round ho chuka hota hai. Seekh square roots wali hi hai: **exact integer jawab ko exact integer tareeka chahiye.**

> **Note:** Agar kabhi floating-point andaaza use karo, to use andaaza hi maano. Integer checks se sudhaaro: jab tak `r^3 > s` neeche jaao, jab tak `(r + 1)^3 ≤ s` upar jaao. Tab floating point sirf samay le sakta hai, sahi-pan kabhi nahi.

Teesra range hai. `hi = s` sahi upari seema hai, kyunki root kabhi number se bada nahi hota. Par `s = 10^18` ke liye pehla `mid` `5 · 10^17` hai, aur uska cube lagbhag `1.25 · 10^53`. Java me `long` chupchaap ghoom jaata hai aur comparison bekaar ho jaata hai; C++ me signed overflow undefined behaviour hai. Ilaaj `hi = min(s, 10^6)` hai.

**C++: `|x|` par 1 search, aakhir me sign.**

```cpp
long long s = x < 0 ? -x : x;
long long lo = 0, hi = std::min(s, LIMIT);
while (lo < hi) {
    long long mid = lo + (hi - lo) / 2;
    if (mid * mid * mid >= s) hi = mid;
    else lo = mid + 1;
}
long long r = lo;
string ans;
if (r * r * r == s) ans = to_string(x < 0 ? -r : r);
else ans = "NO";
```

`LIMIT` `1000000LL` hai, to `std::min` ke dono taraf `long long` hain.

**Java: wahi.**

```java
long s = x < 0 ? -x : x;
long lo = 0, hi = Math.min(s, LIMIT);
while (lo < hi) {
    long mid = lo + (hi - lo) / 2;
    if (mid * mid * mid >= s) hi = mid;
    else lo = mid + 1;
}
long r = lo;
String ans;
if (r * r * r == s) ans = Long.toString(x < 0 ? -r : r);
else ans = "NO";
```

Yahan `LIMIT` `1000000L` hai. `x` `in.nextLong()` se padha jaata hai.

## Code likho

Agar search aur sign wali trick saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya `x` 64-bit hai, aur kya `s = |x|` bina overflow ke nikla?
- Kya `hi` `min(s, 10^6)` se shuru hota hai, taaki `mid^3` zyada se zyada `10^18` rahe?
- Kya condition `mid^3 >= s` hai (pehla kaafi bada `r`), `hi = mid` aur `lo = mid + 1` ke saath?
- Loop ke baad kya cube ko `==` se milaaya gaya?
- Kya root par `x` ka sign waapas laga?
- Kya `x = 0` 0 print karta hai, NO nahi?
- Kya shabd theek `NO` hai?

[[code-tabs]]

Saare 5 programs `|x|` par wahi search chalaate hain. C++, Java aur C 64-bit integers use karte hain, aur unka `mid * mid * mid` kabhi `10^18` paar nahi karta. JavaScript `x` ko `BigInt` ke roop me padhta hai, kyunki saadha number `2^53` se upar ki values exact nahi rakh sakta. Python ke integers kisi bhi size par exact hain. Java `In` reader se padhta hai aur `StringBuilder` se print karta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur 3 searches dekhte hain.

[[visual:cube-round-dry-run]]

8 ke liye search 4, 2 aur 1 aazmata hai aur 2 par khatam hota hai, jiska cube 8 hai. -8 ke liye wo `s = 8` par bilkul wahi kadam chalta hai, aur sirf print hua sign badalta hai. 9 ke liye wo 4, 2 aur 3 aazmata hai aur 3 par khatam hota hai, par `27 ≠ 9`, to NO.

**Time complexity:** O(q · log M) jahan `M = min(|x|, 10^6)`, to har call lagbhag 20 kadam. `4 · 10^4` calls ke liye ye 10^6 se kam kadam hain, jabki upar chalne me `4 · 10^10`.

**Space complexity:** Output ke alawa O(1).

Dilchasp observations:

- **Symmetry kaam aadha karti hai.** `(-r)^3 = -(r^3)`, to `|x|` par 1 search dono sign sambhaalta hai.
- **"Pehla kaafi bada `r`, phir barabari check"** "kya exact hai?" aur "kya hai?" dono ka jawab saath deta hai. Yahi pattern perfect squares, perfect powers, aur "kya `x` is sorted list me hai?" check karta hai.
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
- Barabari check bhoolna aur non-cube ke liye upar round kiya root print karna.
- 0 ke liye `NO` print karna.
- `x` ko 32-bit `int` me padhna.

Is chapter ke related problems: `floor-square-root` (squares ke liye wahi "pehla bahut bada" search, check ki jagah neeche round kiya), `first-second-crossing-target` (aise formula par samay ka search jiski value overflow ho sakti hai), aur `roll-number-lookup` (sorted array par wahi "dhoondho, phir barabari check" idea).

Interview follow-ups:

- **Non-cube ke liye neeche round kiya cube root kaise print karoge?** `x ≥ 0` ke liye jab `r^3 > s` to `r - 1`, warna `r`. Negative `x` ke liye dhyaan do: negative root ko neeche round karna 0 se door jaana hai, to jawab `-r` hai.
- **Kisi bhi `k` ke liye `k`-th roots ka kya?** Wahi search, jahan `mid^k` baar-baar multiply karke nikalta hai aur product `s` paar karte hi jaldi ruk jaata hai. Wahi jaldi rukna overflow-safe check hai.
- **Agar `|x|` `10^36` tak ho sake?** 128-bit integers ya `BigInteger` use karo, aur `10^12` tak search karo.
- **Numbers ki poori array ko cube ke liye tez kaise test karoge?** Agar numbers chhote hain, to limit tak ke saare cubes ek hash set me pehle se rakh lo. Bade numbers ke liye har number ka search hi sahi auzaar hai.
- **Kya bina kisi multiplication overflow ke cube check kar sakte ho?** Haan: `mid ≥ 1` ke liye integer division se `mid` ko `s / mid / mid` se milao. Ise padhna dheema hai, isliye hum tight seema pasand karte hain.

**Revision card:** `s = |x|`; `[0, min(s, 10^6)]` me pehla `r` jisme `r^3 ≥ s`; cube tabhi jab `r^3 == s`; `r` ko `x` ke sign ke saath print karo, warna NO; lagbhag 20 kadam; 64-bit, `cbrt` nahi.

**Exact sawaalon ko exact auzaar chahiye: sign ko alag rakho, aisi range search karo jo overflow na kar sake, aur 1 barabari check ko faisla karne do.**
