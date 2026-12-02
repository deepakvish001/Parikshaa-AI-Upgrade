## Samasya

**`n` locker codes `a[0..n-1]` diye hain, har ek `2^30` se neeche. Saare pairs `i < j` par `a[i] XOR a[j]` ka jod print karo.**

```
Input:
4
6 17 11 24

Output:
120
```

6 pairs dete hain `6 ^ 17 = 23`, `6 ^ 11 = 13`, `6 ^ 24 = 30`, `17 ^ 11 = 26`, `17 ^ 24 = 9` aur `11 ^ 24 = 19`. Inka jod `23 + 13 + 30 + 26 + 9 + 19 = 120` hai.

## Samasya samjho

Task 1 line ka hai, aur dheema jawab 2 nested loops hain. Poori problem isi baare me hai ki wo 2 loops itne dheeme kyun hain aur unki jagah kya ginna hai. Pehle pakka kar lete hain ki joda kya ja raha hai.

- **Code** 0 se `2^30 − 1` tak ka poora number hai, to usme 30 bits hain, 0 (sabse neecha) se 29 (sabse ooncha) tak number kiye hue.
- 2 codes ka **clash** unka XOR hai. `x ^ y` ka bit `b` 1 hai jab `x` ka bit `b` aur `y` ka bit `b` alag hon, aur 0 jab same hon.
- **Jawab** alag-alag students ke har pair ka clash jodta hai, har pair ek baar. `n` students ke saath `n(n − 1) / 2` pairs hain.

Ye rahe Sample 1 ke 4 codes binary me, har ek 5 bits, sabse ooncha bit left me:

| code | bit 4 | bit 3 | bit 2 | bit 1 | bit 0 |
|---|---|---|---|---|---|
| 6 | 0 | 0 | 1 | 1 | 0 |
| 17 | 1 | 0 | 0 | 0 | 1 |
| 11 | 0 | 1 | 0 | 1 | 1 |
| 24 | 1 | 1 | 0 | 0 | 0 |

Pair `(6, 17)` lo. Ye bits 0, 1, 2 aur 4 me alag hain, to `6 ^ 17` me ye 4 bits set hain: `1 + 2 + 4 + 16 = 23`. Ye XOR seedha table se padha gaya.

> **Note:** XOR subtraction nahi hai. `6 ^ 17 = 23`, jabki `17 − 6 = 11`. Clash alag bits ginta hai, har ek apni keemat par, bits ke beech koi udhaar nahi. Theek isi wajah se hum ek baar me 1 bit dekh payenge.

Hal ka dhaancha, hal jaane se pehle:

```
read n and the codes -> count something per bit -> combine the counts into 1 number -> print it
```

### Input ke sawaal

- Kitne codes? **1 se 1.5 · 10^5 tak.**
- Code kitna bada? **0 se 2^30 − 1 = 1073741823 tak.** Ye `int` me aata hai.
- Kya codes dohra sakte hain? **Haan.** 2 barabar codes 0 bits me clash karte hain, to unka pair 0 jodta hai.
- Kya `n` 1 ho sakta hai? **Haan.** Tab koi pair hai hi nahi.

### Output ke sawaal

- Kya print hota hai? **1 number.**
- Kya ye 0 ho sakta hai? **Haan,** jab `n = 1` ho ya saare codes barabar hon.
- Ye kitna bada ho sakta hai? Chalo ise theek se baandhte hain, kyunki yahan type maayne rakhta hai. Ek clash zyada se zyada `2^30 − 1` hai, aur zyada se zyada `n(n − 1) / 2 ≈ 1.1 · 10^10` pairs hain, to ek moti had `1.2 · 10^19` hai. Ye `2^63 − 1 ≈ 9.22 · 10^18` se upar hai, sabse bada signed 64-bit number! To moti had kaafi nahi, aur hume tez nazar chahiye. Wo neeche per-bit counts se milegi: asli maximum lagbhag `6 · 10^18` hai, jo **signed 64-bit integer me aata hai**, C++ me `long long` aur Java me `long`. 32-bit `int` Sample 3 me hi overflow ho jaata hai.

**Kya sorting se koi shortcut hai?** Sorting tab madad karti hai jab sawaal values ke order ke baare me ho, jaise sabse chhota farak. XOR order ko follow nahi karta: `7 ^ 8 = 15` jabki `7 ^ 6 = 1`, haalaanki 8 aur 6 dono 7 ke bagal me hain. To codes sort karne se pairs kisi kaam ke tareeke se group nahi hote, aur hum ek aur pakad dhoondhenge: khud bits.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch cases haath se hal karte hain.

**Example 1:** Sample 1, codes `6 17 11 24` → `120`.

**Kyun ye example?** Isme 4 codes hain, to 6 pairs, jo haath se check karne ke liye kaafi kam hain. 0 se 4 tak har bit kuch codes me hai aur kuch me nahi, to har bit kuch jodta hai, aur bit 2 sirf 1 code me hai, jo ek asamaan bantwara dikhata hai.

**Example 2:** 1 code, `7` → `0`.

**Kyun ye example?** Koi pair nahi hai. Hal ko code ka khud se pair nahi banana chahiye: `7 ^ 7 = 0` waise bhi, par jo formula `n(n − 1) / 2` ki jagah `n · n` pairs ginta hai wo doosre cases me galat hoga.

**Example 3:** `1073741823 0 0 1073741823` → `4294967292`.

**Kyun ye example?** `1073741823 = 2^30 − 1` me saare 30 bits set hain, bit 29 bhi. Full code aur 0 ke 4 pairs har ek `1073741823` jodte hain, aur 2 barabar pairs 0 jodte hain. Jod `4 · 1073741823 = 4294967292` hai, `2^31 − 1` se zyada, to ye 32-bit total todta hai, aur har us loop ko jo bit 29 bhool jaaye.

**Example 4:** `1 2 3` → `6`.

**Kyun ye example?** Ye itna chhota hai ki idea dikh jaaye. `1 ^ 2 = 3`, `1 ^ 3 = 2`, `2 ^ 3 = 1`, to jod 6 hai. Ab bits se gino: bit 0 1 aur 3 me hai, 2 me nahi, to bit 0 me alag pairs `(1, 2)` aur `(2, 3)` hain: 2 pairs, har ek 1 jodta hai. Bit 1 2 aur 3 me hai, 1 me nahi: pairs `(1, 2)` aur `(1, 3)` wahan alag hain, 2 pairs, har ek 2 jodta hai. Total `2 · 1 + 2 · 2 = 6`. Wahi jawab, alag tareeke se gina.

Chalo Example 1 haath se karte hain, pehle pair se, dheeme tareeke se, taaki ek number ho jis par bharosa kar sakein.

- `6 ^ 17 = 23`, `6 ^ 11 = 13`, `6 ^ 24 = 30`. Running jod `66`.
- `17 ^ 11 = 26`, `17 ^ 24 = 9`. Running jod `101`.
- `11 ^ 24 = 19`. Jod `120`.

Ab yahi bits se, upar wali table use karke. Har bit ke liye likho kin codes me wo hai.

- Bit 0 (keemat 1): codes 17 aur 11 me hai, 6 aur 24 me nahi. Bit 0 me alag pairs wo hain jo har taraf se 1 code lete hain: `2 · 2 = 4` pairs. Ye `4 · 1 = 4` jodte hain.
- Bit 1 (keemat 2): 6 aur 11 me hai, 17 aur 24 me nahi. Phir `2 · 2 = 4` pairs, jo `4 · 2 = 8` jodte hain.
- Bit 2 (keemat 4): sirf 6 me hai. Baaki 3 me nahi. `1 · 3 = 3` pairs, jo `3 · 4 = 12` jodte hain.
- Bit 3 (keemat 8): 11 aur 24. `2 · 2 = 4` pairs, jo `32` jodte hain.
- Bit 4 (keemat 16): 17 aur 24. `4` pairs, jo `64` jodte hain.

`4 + 8 + 12 + 32 + 64 = 120`. Wahi jawab, aur humne ek bhi pair nahi banaya.

Observations:

- **XORs ka jod bits par jod me toot jaata hai.** Har clash un bits `b` par `2^b` ka jod hai jahan pair alag hai. To total, saare bits `b` par, `2^b` guna bit `b` me alag pairs ki ginti ka jod hai.
- **Bit `b` me alag pairs ginna aasaan hai.** Agar `ones` codes me bit `b` hai aur `zeros = n − ones` me nahi, to pair bit `b` me theek tab alag hai jab wo har group se 1 code le: `ones · zeros` pairs.
- **Bits aapas me baat nahi karte.** XOR me carry nahi hota. Bit 3 me jo hota hai uska bit 4 par koi asar nahi. Isiliye har bit ko akele gin sakte hain.
- **Har pair ek baar gina jaata hai.** `ones · zeros` har group se 1 code chunta hai, to pair `(x, y)` aur pair `(y, x)` ek hi chunaav hain, 1 baar gine gaye, jo `i < j` se milta hai.

**Pehle ek galat mod.** Koi jod ke saath chaalaak banne ki koshish karta hai: "`a[i] ^ a[j]` ka jod `a[i] + a[j]` ka jod minus kuch hai", aur `(n − 1) · (sum of all codes)` jodta hai. Example 4 par ye `2 · 6 = 12` hai, 6 nahi. **Par ye galat jawab deta hai!** XOR addition jaisa sirf tab hai jab 2 codes ka koi 1 bit common na ho. Jab dono me bit `b` ho, addition `2 · 2^b` ginta hai aur XOR 0. **Seekh: XOR me carry nahi hota, to use har bit par socho, kisi tarah ke jod ki tarah nahi.**

**Ek doosra galat mod.** Per-bit formula haath me aane ke baad koi Java me likhta hai `int ones, zeros;` aur `total += (long)(ones * zeros) << b;`. Ye saare 3 samples pass karta hai. 1.5 · 10^5 codes wale test par jahan har neecha bit lagbhag aadhe codes me hai, `ones · zeros` lagbhag `75000 · 75000 = 5.6 · 10^9` hai. **Par ye galat jawab deta hai!** Product cast se pehle `int` me hota hai, to wo `2^31` par wrap hokar kachra ban jaata hai; `long` me cast bahut der se aata hai. **Seekh: product ka type uske operands tay karte hain, na ki wo jagah jahan tum use rakhte ho. Counts ko `long` banao (ya guna karne se pehle unme se 1 ko cast karo).** C++ me yahi galti signed overflow hai, jo undefined behaviour hai, to program kuch bhi print kar sakta hai.

### Brute force

Seedha tareeka: 2 loops, har pair ka XOR, jodo.

```
total = 0
for i = 0 .. n - 1:
    for j = i + 1 .. n - 1:
        total += a[i] ^ a[j]
print total
```

Ye saaf taur par sahi hai, aur 64-bit `total` ke saath kabhi overflow nahi hota.

Ye kitna dheema hai? Ye `n(n − 1) / 2` pairs banata hai. `n = 1.5 · 10^5` ke liye ye lagbhag `1.1 · 10^10` pairs hain. Har step 1 XOR aur 1 jod hai, CPU ka sabse sasta kaam, aur phir bhi hamari machine par C++ me 4 second se zyada lagta hai jabki limit 1 second hai. Chhote tests ke liye ye perfect checker hai.

Barbaadi kahan hai? Har pair ko poora dekha jaata hai. Par jawab ko is se matlab nahi ki kaun se pairs kaun se bits me saath alag hain; use sirf har bit ke liye ye chahiye ki kitne pairs us bit me alag hain. Ye ek ginti hai, aur ginti groups se ban sakti hai bina pairs list kiye.

### Optimal

Har bit `b` ke liye 0 se 29 tak:

1. **Gino** `ones`, wo codes jinme bit `b` set hai: har `i` ke liye `(a[i] >> b) & 1` test karo.
2. **Rakho** `zeros = n − ones`.
3. **Jodo** `ones · zeros · 2^b` total me.

```
answer = sum over b = 0..29 of ones[b] · (n − ones[b]) · 2^b
```

Chalo ise Example 3 par chalaate hain, `1073741823 0 0 1073741823`. 0 se 29 tak har bit `b` 2 full codes me hai aur 2 zeros me nahi. To har bit ke liye `ones = 2` aur `zeros = 2`, aur bit `4 · 2^b` jodta hai. Saare 30 bits par jod: `4 · (2^0 + 2^1 + ... + 2^29) = 4 · (2^30 − 1) = 4294967292`. Ye sample se milta hai. Aur ye jaal dikhata hai: loop `for b in range(29)` bit 28 par ruk jaata hai aur `4 · 2^29 = 2147483648` kho deta hai, jawab ka lagbhag aadha.

**Ek chhota speed-up jo hum use karte hain.** Sabse bade code se upar ke bits har code me 0 hain, to `ones = 0` aur wo kuch nahi jodte. Reference jaise hi `mx >> b` 0 ho ruk jaata hai, jahan `mx` sabse bada code hai. Isse jawab nahi badalta; ye bas khaali bits skip karta hai, aur neeche ka dry run sirf wo 5 bits dikhata hai jo Sample 1 use karta hai.

**Ab had, theek se.** 1 bit ke liye `ones + zeros = n`, to product `ones · zeros` sabse bada tab hai jab 2 groups barabar hon: `ones · zeros ≤ (n / 2)^2 = n^2 / 4`. (Ye niyam hai "fixed perimeter wala rectangle sabse zyada area tab deta hai jab wo square ho".) To

```
answer ≤ (n^2 / 4) · (2^0 + 2^1 + ... + 2^29) = (n^2 / 4) · (2^30 − 1)
```

`n = 1.5 · 10^5` ke saath `n^2 / 4 = 5.625 · 10^9`, aur `2^30 − 1 < 1.0738 · 10^9`, to jawab `6.05 · 10^18` se neeche hai. Sabse bada signed 64-bit number lagbhag `9.22 · 10^18` hai. **Ye aata hai, jagah ke saath.** Pairs wali moti had bahut niraashaawaadi thi kyunki koi pair saare bits me alag nahi ho sakta jab har doosra pair bhi ho: jab aadhe codes me ek bit hai, to baaki aadhe me wo nahi ho sakta.

Isiliye akela `ones · zeros` bhi `int` me nahi aata: ye `5.625 · 10^9` tak ja sakta hai, `2^31 − 1 ≈ 2.1 · 10^9` se zyada.

> **Note:** Sabse bade jawab ke liye aadhe codes 0 aur aadhe `2^30 − 1` hone chahiye. Tab har bit codes ko 2 barabar hisson me baantta hai. Hamara sabse bada aisa test `1.2 · 10^5` codes ka hai, kyunki 10 digits ke `1.5 · 10^5` codes input size cap me nahi aate. Uska jawab `3600000000 · 1073741823` hai, lagbhag `3.87 · 10^18`.

**C++.**

```cpp
long long mx = *max_element(a.begin(), a.end());
long long total = 0;
for (int b = 0; (mx >> b) > 0; b++) {
    long long val = 1LL << b;
    long long ones = 0;
    for (long long x : a) ones += (x >> b) & 1;
    long long zeros = n - ones;
    total += ones * zeros * val;
}
```

Sab kuch `long long` hai: counts, bit ki keemat aur total. Tab `ones * zeros * val` shuru se 64-bit product hai. `1LL << b` shift ko bhi 64 bits me rakhta hai; `b ≤ 29` ke liye saada `1 << b` bhi aa jaata, par yahan bits bachane ki koi wajah nahi.

**Java.**

```java
long total = 0;
for (int b = 0; (mx >> b) > 0; b++) {
    long val = 1L << b;
    long ones = 0;
    for (long x : a) ones += (x >> b) & 1;
    long zeros = n - ones;
    total += ones * zeros * val;
}
```

Java me `ones` ka `long` hona hi poora fix hai. Agar `ones` aur `zeros` `int` hote, to expression `ones * zeros` 32 bits me banta aur chupchaap wrap ho jaata, jaise doosre galat mod me.

**Ye sahi kyun hai?** Har clash ko uske bits par jod ki tarah likho: `a[i] ^ a[j] = sum over b of d_b(i, j) · 2^b`, jahan `d_b(i, j)` 1 hai agar 2 codes bit `b` me alag hain aur 0 agar nahi. Saare pairs par jodkar aur 2 jodon ki jagah badalkar, total `sum over b of 2^b · (number of pairs with d_b = 1)` hai. Pair me `d_b = 1` theek tab hai jab 1 code me bit ho aur doosre me na ho, aur aise unordered pairs ki ginti `ones · zeros` hai. To formula theek wahi jodta hai jo 2 loops, bas alag order me.

**Complexity boxes.** Brute force `O(n^2)` hai. Per-bit ginti `O(30 · n)` hai: codes par 30 passes, limits par lagbhag `4.5 · 10^6` steps. Kya isse behtar ho sakta hai? Saare `n` codes padhne hi padenge, to `O(n)` farsh hai, aur 30 bits ki ginti se aaya ek chhota constant hai. Ek single pass jo har code par saare 30 counters update kare wahi kaam alag order me karta hai; dono theek hain.

## Code likho

Code kuch hi lines ka hai. Pehle sanity checks:

- Kya bit loop bits 0 se 29 tak (ya sabse bade code ke sabse oonche bit tak) cover karta hai?
- Kya `ones` `(x >> b) & 1` se gina gaya hai, `x & b` se nahi (jo kuch aur test karta hai)?
- Kya `zeros` `n − ones` ke barabar hai, jahan `n` codes ki ginti hai, pairs ki nahi?
- Kya product `ones · zeros · 2^b` pehle guna se hi 64 bits me hai?
- Kya total 64-bit hai?
- Kya `n = 1` ka jawab 0 hai? (`n = 1` par `ones · zeros` 0 hai, kyunki 2 groups me se 1 khaali hai.)

**`x & b` ke baare me.** Ek aam chook hai bit ko `x & b` se test karna, jo code ko number `b` ke saath AND karta hai, bit `b` ke saath nahi. Sahi tests `(x >> b) & 1` ya `x & (1 << b)` hain. Example 4 par ye chook turant bekaar counts deti hai, to samples se pakadna aasaan hai.

**JavaScript ke baare me.** JavaScript numbers 64-bit floats hain, sirf `2^53 ≈ 9 · 10^15` tak exact. Hamara jawab lagbhag `6 · 10^18` tak ja sakta hai, usse bahut upar. To JavaScript reference saade numbers me ginta hai (counts `1.5 · 10^5` se neeche rehte hain) aur har hissa `BigInt` ki tarah jodta hai. Total ke liye saade numbers use karne se aakhri digits chupchaap round ho jaate.

**30 ki jagah 1 pass.** Reference har bit ke liye codes par ek baar chalta hai. Ek aur tareeka kul milakar ek baar chalta hai: ek array `ones[0..29]` rakho, aur har code ke 30 bits 30 counters me jodo. Kaam wahi hai, `30 · n` bit tests, par codes sirf ek baar padhe jaate hain, jo tab madad karta hai jab wo dheeme stream se aayein. Dono same counts dete hain, to dono same jawab.

**Overflow kaisa dikhta hai.** Random 13-bit values wale `1.5 · 10^5` codes ka test lo. Bit 0 ke liye lagbhag aadhe codes odd hain, maan lo `ones = 75012` aur `zeros = 74988`. Asli product `5624999856` hai. 32-bit `int` me ye wrap hokar `5624999856 − 4294967296 = 1330032560` ban jaata hai. Jawab bit 0 ke liye `2^32` se galat hai, bit 1 ke liye `2 · 2^32` se, aur aise hi: bahut bade farak se galat, bina crash aur bina warning. Isiliye hidden tests me aisa case hai, haalaanki kisi sample me nahi.

**Brute force ke khilaaf test karo.** 200 codes tak ke random tests 2 loops ko pal bhar me chalate hain aur galat formula turant pakadte hain. Ye `int` product nahi pakadte: uske liye balanced bits wale lagbhag `10^5` codes chahiye, isiliye random 13-bit codes wala ek bada test hidden set me hai. Ye bit 29 ka chhootna bhi tab tak nahi pakadte jab tak codes use use na karein, to random 30-bit codes bhi wahan hain.

[[code-tabs]]

C++ aur Java code step by step milte hain: codes aur sabse bada code padho, phir har bit ke liye ones gino, zeros rakho, aur 64-bit total me `ones · zeros · 2^b` jodo. C version `long long` ke saath yahi karta hai. JavaScript version har hissa `BigInt` ki tarah jodta hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum ek baar me 1 bit dekhte hain: kitne codes me wo hai, kitne pairs usme alag hain, aur wo kya jodta hai.

[[visual:locker-clash-dry-run]]

5 bits 4, 8, 12, 32 aur 64 jodte hain, aur total 120 hai, wahi jo 6 pairs ko haath se jodkar aaya.

**Time complexity:** `O(30 · n)`: 30 bits me se har ek ke liye codes par 1 pass. `n = 1.5 · 10^5` ke liye ye lagbhag `4.5 · 10^6` steps hain, jabki brute force ke lagbhag `1.1 · 10^10`.

**Space complexity:** codes ke liye `O(n)`; counts ko `O(1)` extra chahiye.

Dilchasp observations:

- **Contribution counting.** Pairs par chalkar har ek ki value jodne ki jagah, value ke hisson (yahan bits) par chalo aur gino ki har hissa kitne pairs me aata hai. Ye trick kai `O(n^2)` pair sums ko `O(n)` me badal deti hai.
- **XOR, AND aur OR teeno bits se toot-te hain.** AND ke liye pair me bit `b` tab hai jab dono codes me ho: `ones · (ones − 1) / 2` pairs. OR ke liye, jab kam se kam 1 me ho: saare pairs minus `zeros · (zeros − 1) / 2`. Wahi counts, alag formula.
- **2 counts ka product tab sabse bada hai jab wo barabar hon.** `ones · zeros ≤ n^2 / 4`. Yahi chhoti baat asli had deti hai aur type tay karti hai.
- **Product ka type uske operands tay karte hain.** `(long)(ones * zeros)` der se hai; `(long) ones * zeros` samay par hai.
- **Jod me order maayne nahi rakhta.** "Pairs par" aur "bits par" ki jagah badalna bas same numbers ko alag order me jodna hai.

Humne kaise test kiya:

- Brute force ne 300 codes tak ke har chhote test ko check kiya.
- `2^30 − 1` aur 0 wale codes bit 29 use karte hain aur 32-bit total todte hain (Sample 3).
- Random 13-bit values wale 1.5 · 10^5 codes `ones · zeros` ko `2^31` ke paar le jaate hain, jo `int` product pakadta hai.
- Sirf bit 29 wale codes, ya theek 1 code me bit 29, us loop ko pakadte hain jo bit 28 par rukta hai.
- Saare barabar codes aur `n = 1` 0 dete hain.
- Powers of 2 har pair ko theek 2 bits me alag banate hain.
- 1.5 · 10^5 codes 2 nested loops ka time khatam kar dete hain.

Aam galtiyan:

- `ones · zeros` ko 32 bits me guna karna.
- Sirf bits 0 se 28 tak loop karna, ya 31 ya 32 bits par aise loop karna ki signed type ka sign bit padha jaaye.
- Bit ko `(x >> b) & 1` ki jagah `x & b` se test karna.
- Ordered pairs ginna, jo jawab dugna kar deta hai, ya `i = j` shaamil karna.
- Total ko 32-bit type me rakhna, ya `2^53` se upar JavaScript number me.

Is chapter ki related problems: `range-xor-of-readings` (prefix XOR se range par XOR), `xor-of-every-stretch` (XORs ke set me har value kitni baar aati hai, aur sirf odd counts kyun maayne rakhte hain) aur `or-sum-of-stretches` (wahi per-bit ginti, har lagaatar stretch ke OR par lagaayi gayi).

Interview follow-ups:

- **Agar sawaal saare pairs par `a[i] AND a[j]` ka jod ho to?** Har bit ke liye wo pairs jinme dono codes me wo ho: `ones · (ones − 1) / 2`, guna `2^b`.
- **Agar `a[i] OR a[j]` ka jod ho to?** Har bit ke liye saare pairs minus wo pairs jinme kisi me nahi: `n(n − 1) / 2 − zeros · (zeros − 1) / 2`, guna `2^b`.
- **Agar codes `2^60` tak ho sakein to?** Loop 60 bits tak jaata hai, aur had `n^2 / 4 · 2^60` ban jaati hai, jo bade `n` ke liye 64 bits me nahi aati. 128-bit integers use karo, ya jawab kisi prime ke modulo print karo.
- **Agar jawab `10^9 + 7` ke modulo maanga jaaye to?** Guna se pehle `ones · zeros mod p` aur `2^b mod p` reduce karo, aur total reduced rakho.
- **Agar ek baar me 1 code judta hai aur har baar ke baad jod poochha jaaye to?** Har bit ke liye `ones[b]` rakho. Naya code `x` `sum over b of (bit b of x is 1 ? zeros[b] : ones[b]) · 2^b` jodta hai, saare pichhle codes ke saath clashes, `O(30)` me.
- **Agar warden jod ki jagah sabse bada single clash maange to?** Ginti ab madad nahi karti, kyunki best pair dhoondhna hai, ginna nahi. Uska tool codes ka binary trie hai, bit 29 se neeche chalte hue, jo ek aage ke stage me aata hai. Sabse chhote clash wala pair aasaan hai: wo hamesha sort ke baad 2 padosi hote hain, jaise is chapter ki ek aur problem dikhati hai.
- **Agar sirf `j − i ≤ k` wale pairs ginein to?** Tab groups har `i` ke saath badalte hain. Aakhri `k` codes ki sliding window ke per-bit counts rakho: naye code ke bits jodo, puraane ke hatao, aur har step `O(30)` leta hai.

**Revision card:** har bit `b`: `ones` = bit wale codes, `zeros = n − ones`; alag pairs = `ones · zeros`; jawab = `sum of ones · zeros · 2^b`; `O(30 · n)`; 64-bit me guna; had `n^2 / 4 · (2^30 − 1)` signed 64-bit me aati hai.

**Jab jod saare pairs par chale aur value swatantra hisson me toot-ti ho, to pairs par jaane ki jagah gino ki har hissa kitne pairs me aata hai.**
