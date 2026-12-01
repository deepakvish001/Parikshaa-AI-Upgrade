## Samasya

**`q` numbers `x` diye hain, har ek `10^18` tak. Har ek ke liye sabse bada `r` print karo jisme `r · r ≤ x`: diyon ke sabse bade poore square ki side.**

```
Input:
3
10
0
4

Output:
3
0
2
```

10 diyon ke saath 3 by 3 square 9 diye leta hai aur fit hota hai, par 4 by 4 square ko 16 chahiye, jo bahut zyada hai. To side 3 hai. 0 diyon ke saath side 0 hai. 4 diyon ke saath 2 by 2 square saare diye le leta hai.

## Samasya samjho

Turant code par mat koodo. Pehle saaf karte hain ki kya poocha hai aur ye dikhne se mushkil kyun hai.

Task **integer square root** hai, neeche round kiya hua: sabse bada poora number `r` jiska square `x` se zyada na ho. Maths me ise `⌊√x⌋` likhte hain. Zyadatar bhashaon me `sqrt` function hota hai, to pehla khayal hai "bas `sqrt` call kar do". Is khayal ko pakad ke rakho; hum ispar waapas aayenge, kyunki yahi wo jagah hai jahan ye problem kaat ta hai.

Wo details jo output tay karti hain:

- **`x` 0 ho sakta hai.** Tab `r = 0`, kyunki `0 · 0 = 0`.
- **`x` perfect square ho sakta hai,** jaise 4 ya 25. Tab `r · r = x` theek, aur jawab khud `r` hai, `r - 1` nahi.
- **`x` perfect square se theek neeche ho sakta hai,** jaise 24. Tab jawab agle square ke root se 1 kam hai: 4, 5 nahi.
- **`x` bahut bada ho sakta hai, `10^18` tak.** Iske liye 64-bit integer chahiye, aur yahin floating point exact rehna band karta hai.
- **Hum `r` print karte hain, `r · r` nahi.** Square ki side, use hue diye nahi.

Hal ka dhaancha, hal jaanne se pehle:

```
read x -> find the largest r with r * r <= x -> print r
```

> **Note:** Jab input ka koi number `10^18` tak pahunch sake, to sabse pehle 2 sawaal poochho. Kya har nikaali value 64 bits me aati hai? Aur kya koi kadam `double` se guzarta hai, jo sirf lagbhag 15 se 16 exact digits rakhta hai?

### Input ke baare me sawaal

- Kitni galiyan? **1 se `4 · 10^4` tak.**
- `x` kitna bada? **0 se `10^18` tak.** Ye 32-bit `int` me nahi aata; `long long` ya `long` use karo.
- Kya `x` negative ho sakta hai? **Nahi.** Kisi gali ko 0 se kam diye nahi mil sakte.

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan.** `r = 0` hamesha fit hota hai, to sabse bada `r` maujood hai.
- `r` kitna bada ho sakta hai? **Zyada se zyada `10^9`,** kyunki `10^9 · 10^9 = 10^18`. To `r` khud 32-bit `int` me aata hai, par `r · r` nahi.
- Kya 2 jawab sahi ho sakte hain? **Nahi.** Sabse bada `r` 1 hi number hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `x = 10, 0, 4` → `3, 0, 2`.

**Kyun ye example?** Ek normal non-square (10), sabse chhota mumkin input (0) aur ek perfect square (4). Har ek jawab ke alag sire ko test karta hai: 2 squares ke beech, 0 par, aur theek square par.

**Example 2:** `x = 10^18` aur `10^18 - 1` → `10^9` aur `999999999`.

**Kyun ye example?** Ye sabse bada input hai aur usse theek neeche wala. Unke jawab 1 se alag hain, par `double` values ke roop me dono, yaani 2 input, ek hi number hain. Ye example floating point pakadne ke liye hai.

**Example 3:** `x = 1, 2, 3, 24, 25` → `1, 1, 1, 4, 5`.

**Kyun ye example?** Kai inputs ka ek hi jawab hai (1, 2 aur 3 sab 1 dete hain), aur 24 aur 25 ek perfect square ke 2 taraf baithe hain. Jo hal neeche ki jagah upar round karta hai wo 2 aur 3 ke liye 2 print karta hai, aur 24 ke liye 5.

Chalo `x = 10` ke liye 0 se shuru karte hain aur har side aazmaate hain:

- `r = 0`: `0 · 0 = 0 ≤ 10`, fit.
- `r = 1`: `1 ≤ 10`, fit.
- `r = 2`: `4 ≤ 10`, fit.
- `r = 3`: `9 ≤ 10`, fit.
- `r = 4`: `16 > 10`, bahut bada. Ruko.

Aakhri fit hone wala `r` 3 hai. Yahi shabdon me brute force hai. Nateejon ka column dekho: fit, fit, fit, fit, bahut bada, aur har bada `r` bhi bahut bada hai, kyunki squares sirf badhte hain. **Jawab "fit" ka ek block hain aur phir "bahut bada" ka ek block.** Hume dono ke beech ki seema chahiye.

Observations:

- **`r` badhne par `r · r` badhta hai.** To "kya `r` fit hota hai?" jawab tak har `r` ke liye true hai aur uske baad false. Ye ek **monotone** sawaal hai, aur binary search ko bas yahi chahiye. Yahan koi array nahi; hum khud numbers `r` par search karte hain.
- **Jawab zyada se zyada `10^9` hai,** aur `x ≥ 1` ke liye zyada se zyada `x` bhi (kyunki `r ≥ 1` ke liye `r ≤ r · r ≤ x`). To hume `min(x, 10^9)` se upar ka koi `r` aazmaane ki zaroorat nahi.
- **`r · r` bahut bada ho sakta hai.** Agar hum kabhi `x = 10^18` ke paas ka `r` aazmaayein, to uska square 64 bits overflow karta hai. Range chhoti rakhna sirf tez nahi, wahi arithmetic ko sahi rakhta hai.

### Brute force

0 se upar gino:

```
r = 0
while (r + 1) * (r + 1) <= x:
    r = r + 1
print r
```

Ye sahi hai: ye pehle bahut bade `r + 1` par rukta hai, to `r` aakhri fit hone wala hai. Par `x = 10^18` ke liye ye `10^9` baar ghoomta hai, 1 gali ke liye lagbhag 1 second C++. `4 · 10^4` galiyon ke saath ye `4 · 10^13` kadam hain. Bahut dheema.

Hamara `brute.py` ye loop nahi hai. Wo Python ka `math.isqrt` use karta hai, jo kisi bhi poore number ka exact integer square root nikaalta hai. Ye tests ke liye ek alag checker hai, 1 line me likha, aur floating point ko kabhi nahi chhoota.

> **Note:** Brute force ka loop hona zaroori nahi. Koi bhi seedha, pakka sahi tareeka checker ka kaam karta hai, library call bhi, jab tak wo wahi idea share na kare jo tum test kar rahe ho.

### Optimal

Hume pehla bahut bada `r` chahiye, yaani pehla `r` jisme `r · r > x`. Phir jawab us `r` me se 1 kam hai. "Monotone sawaal ka pehla `true` dhoondho" theek chapter ka ek template hai:

```
lo = 0, hi = min(x, 10^9) + 1        // hi is surely too big
while lo < hi:
    mid = lo + (hi - lo) / 2
    if mid * mid > x: hi = mid       // mid is too big, the first too-big r is mid or before it
    else:             lo = mid + 1   // mid fits, so the first too-big r is after mid
r = lo - 1
```

**Invariant**: `lo` se neeche ka har `r` fit hota hai (`r · r ≤ x`), aur `hi` se aage ka har `r` bahut bada hai (`r · r > x`). Shuru me 0 se neeche kuch nahi, to pehla hissa khaali aur true hai. Aur `hi = min(x, 10^9) + 1` sach me bahut bada hai: agar `x ≤ 10^9`, to `(x + 1) · (x + 1) > x`; warna `(10^9 + 1)^2 > 10^18 ≥ x`. Jab loop rukta hai, `lo == hi` pehla bahut bada `r` hai, to `lo - 1` aakhri fit hone wala.

`mid · mid` kitna bada ho sakta hai? `mid` hamesha `hi ≤ 10^9 + 1` se neeche hai, to `mid · mid ≤ 10^18`. Ye signed 64-bit integer me aata hai, jiski seema lagbhag `9.2 · 10^18` hai. **Yahi seema overflow-safe compare hai.** Hume kuch chalaak nahi chahiye tha; humne bas aisa `r` aazmaane se mana kiya jo waise bhi jawab nahi ho sakta.

Chalo Example 1 me `x = 10` ke liye chalaate hain. Range `[0, 11]` hai.

- `mid = 0 + (11 - 0) / 2 = 5`. `25 > 10`, bahut bada: `hi = 5`.
- `mid = 0 + (5 - 0) / 2 = 2`. `4 ≤ 10`, fit: `lo = 3`.
- `mid = 3 + (5 - 3) / 2 = 4`. `16 > 10`, bahut bada: `hi = 4`.
- `mid = 3 + (4 - 3) / 2 = 3`. `9 ≤ 10`, fit: `lo = 4`.
- `lo == hi == 4`, pehli bahut badi side. Jawab `4 - 1 = 3` hai.

`x = 0` ke liye range `[0, 1]` hai. `mid = 0`, `0 ≤ 0` fit, `lo = 1`. Jawab 0 hai.

`x = 4` ke liye range `[0, 5]` hai. `mid = 2`, `4 ≤ 4` fit, `lo = 3`. `mid = 4`, `16 > 4`, `hi = 4`. `mid = 3`, `9 > 4`, `hi = 3`. Jawab `3 - 1 = 2` hai. "Fit" me `≤` par dhyaan do: perfect square par `mid · mid == x` fit gina jaata hai, to square khud bach jaata hai.

`x = 10^18` ke liye range `[0, 10^9 + 1]` se shuru hoti hai, lagbhag 2^30 numbers. Ise aadha karte-karte lagbhag 30 kadam lagte hain. Har gali 30 kadam, `4 · 10^4` galiyan: kul lagbhag `1.2 · 10^6` kadam.

**Ye sahi kyun hai?** Sawaal "kya `r · r > x`?" `⌊√x⌋` tak har `r` ke liye false hai aur uske baad har `r` ke liye true. Template har kadam par invariant rakhta hai, har kadam range chhoti karta hai, aur `lo` ko pehle true par khatam karta hai. 1 ghataane se `⌊√x⌋` milta hai.

Ab lalchaane wale galat raaste.

Pehla, aur is problem ke hone ki wajah, `double` par `sqrt` hai. `(long long)sqrt((double)x)` har chhota test paas karta hai. **Lekin ye galat jawab hai!** `double` ek number ke 53 bits rakhta hai, lagbhag 15 se 16 decimal digits. `10^18 - 1` me 18 digits hain. Use `double` me badalne par wo sabse paas ki us value par round hota hai jo `double` rakh sakta hai, jo khud `10^18` hai. Uska square root theek `10^9` hai, aur program `x = 999999999999999999` ke liye `1000000000` print karta hai, jabki `10^9 · 10^9 = 10^18`, `x` se zyada hai. Yahi har `x = r · r - 1` ke saath hota hai jab `x` lagbhag `9 · 10^15` paar karta hai. Seekh: **2^53 ke upar `double` exact nahi hai. Jab jawab exact integer hona chahiye, to use integers se nikaalo.**

> **Note:** Kuch programmers `sqrt` ko ek correction loop se theek karte hain: `r = sqrt(x)` lo, phir `while r * r > x: r--` aur `while (r + 1) * (r + 1) <= x: r++`. Ye chalta hai, aur jaanne laayak trick hai. Par binary search apne aap exact hai, aur yahi idea tum cube roots aur doosre monotone formulas ke liye dobara use karoge, jahan koi library function nahi hota.

Doosra galat raasta range hai. `hi = x + 1` maths me sahi seema hai, kyunki jawab kabhi `x` se upar nahi hota. Par tab pehla `mid` lagbhag `5 · 10^17` hai, aur `mid * mid` lagbhag `2.5 · 10^35`. Java me `long` chupchaap ghoom jaata hai, product koi be-mel number ban jaata hai, shayad negative, aur search galat taraf chalta hai. C++ me signed overflow undefined behaviour hai, jo aur bura hai. Ilaaj seema `min(x, 10^9) + 1` hai, ya aisa compare jo kabhi multiply na kare, jaise `mid > x / mid` (`mid ≥ 1` ke liye).

Teesra galat taraf round karna hai: pehla `r` jisme `r · r ≥ x` dhoondhna aur use print karna. 4 par ye 2 print karta hai, 25 par 5, aur sahi lagta hai. 10 par ye 4 print karta hai, aur 4 by 4 square ko 16 diye chahiye, jo gali ke paas nahi. Ye square root ki ceiling hai, floor nahi. Har baar ek non-square check karo.

**C++: search, `long long` me.**

```cpp
long long lo = 0, hi = std::min(x, LIMIT) + 1;
while (lo < hi) {
    long long mid = lo + (hi - lo) / 2;
    if (mid * mid > x) hi = mid;
    else lo = mid + 1;
}
long long r = lo - 1;
```

`LIMIT` `1000000000LL` hai. Hum `std::min` dono taraf `long long` ke saath likhte hain, kyunki `int` literal ke saath `min(x, 1000000000)` C++ me compile nahi hota.

**Java: wahi `long` ke saath.**

```java
long lo = 0, hi = Math.min(x, LIMIT) + 1;
while (lo < hi) {
    long mid = lo + (hi - lo) / 2;
    if (mid * mid > x) hi = mid;
    else lo = mid + 1;
}
long r = lo - 1;
```

Yahan `LIMIT` `1000000000L` hai. `x` ko `in.nextLong()` se padho; `nextInt()` `2^31 - 1` se upar ki kisi bhi value par exception deta hai.

## Code likho

Agar search saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya `x` 64-bit type me padha gaya?
- Kya `hi` `min(x, 10^9) + 1` se shuru hota hai, kabhi `x + 1` se nahi?
- Kya `mid` 64-bit hai, taaki `mid * mid` 64 bits me nikle?
- Kya "fit" `≤` use karta hai (to `mid * mid > x` ka matlab bahut bada), taaki perfect squares ka root bache?
- Kya hum `lo - 1` print karte hain, `lo` nahi?
- Kya `x = 0` se 0 milta hai?
- Kahin bhi `sqrt`, `pow` ya `double` nahi?

[[code-tabs]]

Saare 5 programs har gali ke liye wahi search chalaate hain. C++, Java aur C 64-bit integers use karte hain, aur unka `mid * mid` kabhi `10^18` paar nahi karta. JavaScript numbers sirf `2^53` tak exact hain, isliye JavaScript program `x` ko `BigInt` ke roop me padhta hai aur poora search `BigInt` me karta hai. Python ke integers kisi bhi size par exact hain. Java `In` reader se padhta hai aur `StringBuilder` se print karta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur har range ko chhota hote dekhte hain.

[[visual:diya-square-dry-run]]

10 ke liye search 5, 2, 4 aur 3 aazmata hai aur 4 par khatam hota hai, to side 3 hai aur 1 diya gate ko jaata hai. 0 ke liye wo sirf 0 aazmata hai. 4 ke liye wo 2, 4 aur 3 aazmata hai aur 3 par khatam hota hai, to side 2 hai aur koi diya nahi bachta.

**Time complexity:** O(q · log M), jahan `M = min(x, 10^9) + 1`, to har gali zyada se zyada lagbhag 30 kadam. `4 · 10^4` galiyon ke liye ye lagbhag `1.2 · 10^6` kadam hain, jabki upar ginne me `4 · 10^13` tak.

**Space complexity:** Output ke alawa O(1). Har gali kuch variables use karti hai.

Dilchasp observations:

- **Binary search ko array nahi chahiye.** Use aisa sawaal chahiye jo number badhne par pehle false, phir true ho. Yahan number side `r` hai.
- **Range sahi hone ka hissa hai.** Tight `hi` search ko chhota karta hai aur `mid * mid` ko 64 bits ke andar rakhta hai.
- **`double` me lagbhag 15 se 16 exact digits hain.** `10^18` me 19 hain. Us size par jo bhi exact chahiye wo integers me rehna chahiye.
- **Floor, ceiling nahi.** "Pehla bahut bada, minus 1" floor deta hai; "pehla kaafi bada" ceiling deta hai. Condition likhne se pehle bolo kaunsa chahiye.
- **Perfect squares aur unke padosi hi test cases hain.** `r · r - 1`, `r · r`, `r · r + 1`.

Humne kaise test kiya:

- Python ke exact `math.isqrt` ne har chhota test check kiya.
- Bade `r` (`10^8` aur `10^9` ke beech) ke saath `x = r · r - 1` wale tests `double` par `sqrt` se 1 zyada print karwaate hain.
- `10^18` ke paas ki values wale tests `hi = x + 1` me `mid * mid` overflow karwaate hain.
- Perfect squares aur unke padosiyon wale tests `≤` banaam `<` aur floor banaam ceiling check karte hain.
- `x = 0`, `x = 1` aur sabse bada `x = 10^18` dono sire check karte hain.
- `x = 2^31 - 1` aur `2^32` check karte hain ki `x` 32-bit `int` me nahi padha gaya.

Aam galtiyan:

- Lagbhag `9 · 10^15` se upar ki values ke liye `double` par `sqrt` use karna.
- `hi = x` ya `hi = x + 1` se shuru karna aur `mid * mid` overflow karna.
- `x` ko `nextInt()` se ya `int` me padhna.
- Usse pehle wale ki jagah pehla bahut bada `r` print karna.
- `>=` use karna aur ceiling square root paana.
- `mid = (lo + hi) / 2` likhna, jo yahan theek hai par tab overflow karta hai jab `lo` aur `hi` khud type ki chhat ke paas hon; template wala roop `lo + (hi - lo) / 2` kabhi nahi karta.

Is chapter ke related problems: `exact-cube-check` (cubes ke liye wahi search, negative numbers ke saath bhi), `first-second-crossing-target` (samay par wahi "pehla true" search, jahan formula ko khud overflow-safe check chahiye), aur `best-bid-under-budget` (wahi floor idea, numbers ki jagah sorted array par).

Interview follow-ups:

- **Kaise check karoge ki `x` perfect square hai?** Isi tarah `r` nikaalo aur `r * r == x` test karo. Floating point ki zaroorat nahi.
- **Ceiling square root ka kya?** Agar `r · r == x` to `r`, warna `r + 1`. Ya pehla `r` dhoondho jisme `r · r ≥ x`.
- **Kya `min(x, 10^9)` wali seema se bach sakte ho?** Haan: `mid * mid > x` ki jagah `mid > x / mid` milao (`mid ≥ 1` ke liye). Integer division kabhi overflow nahi karta. Dhyaan rakho ki matlab wahi rahe: `mid * mid > x`, neeche round karne ke saath `mid > x / mid` ke barabar hai.
- **Agar `x` `10^36` tak ho sake?** 128-bit integers (C++ me `__int128`, Java me `BigInteger`) ya Python use karo. Search wahi hai, lagbhag 60 kadam.
- **Kya 30 kadam se tez kuch hai?** Integers par Newton's method kuch hi kadam me pahunch jaata hai. `math.isqrt` andar wahi use karta hai. Is problem ke liye har gali 30 kadam pehle se limit se bahut neeche hai.

**Revision card:** `[0, min(x, 10^9) + 1]` me pehla `r` jisme `r · r > x`, `r - 1` print karo; `mid = lo + (hi - lo) / 2`; 64-bit, `double` nahi; har `x` lagbhag 30 kadam.

**Jab jawab exact integer ho, to use integers se dhoondho: ek monotone sawaal, ek tight range, aur aisa compare jo overflow na kar sake, kisi bhi floating-point shortcut se behtar hai.**
