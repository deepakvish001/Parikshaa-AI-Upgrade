## Samasya

**Ek poora number `n` padho, 0 se 10^18 tak. Uske digits ka jod chhapo. 0 ke liye jod 0 hai.**

```text
Input:  70925
Output: 23
```

Ye lesson wala digit loop hai, ek chalte hue jod ke saath. Har round `n % 10` se aakhri digit leta hai, use jodta hai, aur `n / 10` se use hata deta hai. Jab `n` 0 ban jaata hai, har digit ek baar jud chuka hota hai. Do baarikiyan tay karti hain ki jawab sahi hai ya nahi: loop ki condition, jo aakhri round ko hone de, aur `n` ka size, jise 64-bit type chahiye.

## Samasya samjho

**Input.** Ek poora number `n`, wo bill number jiska score Pooja nikaalna chahti hai. Starter ne use pehle se `n` naam ke 64-bit variable me padh liya hai.

- Kya `n` 0 ho sakta hai? **Haan.** Uska akela digit 0 hai, isliye jod 0 hai.
- Kya `n` 10^18 ho sakta hai? **Haan.** Wo 1 ke baad 18 zeros hai. Uske digits ka jod bas 1 hai.
- Kya `n` ek `int` me aata hai? **Nahi.** `int` 2147483647 par ruk jaata hai. C aur C++ me `long long`, aur Java me `long` chahiye.
- Kya jod ek `int` me aata hai? **Haan.** Sabse bada jod 18 nines se aata hai: 18 × 9 = 162.

**Output.** Ek line me ek poora number: digits ka jod, 0 se 162 tak.

**Process.** Ek variable `total` rakho jo 0 se shuru ho. Jab tak `n` 0 se zyada hai, `n % 10` ko `total` me jodo, phir `n` ko 10 se bhaag do.

> **Note:** Do operators saara kaam karte hain. `n % 10` aakhri digit deta hai: 70925 % 10 = 5. `n / 10` use hata deta hai, kyunki integer division fraction phenk deta hai: 70925 / 10 = 7092.

## Hal tak pahuncho

Chalo kuch digits haath se jodte hain, unhe daayein se lete hue.

**Udaharan 1:** `70925` → `23`

Kyun ye example? Ye pehla sample hai. Digits 5, 2, 9, 0, 7 ke kram me nikalte hain. Jod 5, 7, 16, 16, 23 badhta hai. Beech wala 0 kuch nahi jodta, par loop phir bhi uspar ek round lagata hai.

**Udaharan 2:** `6` → `6`

Kyun ye example? Ye doosra sample hai. Loop bilkul ek baar chalta hai: 6 jodta hai, aur `n` 0 ban jaata hai. Jo loop jaldi ruk jaaye, wo ye ek round chhod dega aur 0 chhapega.

**Udaharan 3:** `0` → `0`

Kyun ye example? Ye khaas value hai. Condition `n > 0` shuru me hi false hai, isliye loop 0 round chalta hai. `total` abhi bhi 0 hai, aur 0 hi sahi jawab hai. Digits ginne ke ulat, yahan koi extra `if` nahi chahiye.

**Udaharan 4:** `1000000000000000000` → `1`

Kyun ye example? Ye sabse bada input hai, 10^18. Loop 19 round chalta hai. Pehle 18 round 0 jodte hain, aur aakhri round 1 jodta hai. Agar tum is number ko `int` me padhoge, to loop shuru hone se pehle hi value galat hogi.

**Observations.**

- Loop har digit ke liye ek baar chalta hai, isliye zyada se zyada 19 baar.
- Digits daayein se baayein nikalte hain. Jod ke liye kram se fark nahi padta.
- Loop `n` ko mita deta hai: loop ke baad `n` 0 hai. Yahan ye theek hai, kyunki hamein sirf jod chahiye.
- Aakhri round pehle (sabse baayein) digit ka hota hai. Us waqt `n` ek 1 digit wala number hota hai, jaise 7.

### Brute force

Number ko text maano, aur har character ki value jodo:

```text
READ n as text
total ← 0
FOR each character c of the text:
    total ← total + (value of c)
PRINT total
```

Ye chalta hai, aur hamara test tool ise doosri raay ke roop me use karta hai. Par isme text ke tools chahiye jo tumne abhi nahi seekhe, aur ye arithmetic ko chhupa deta hai. Neeche wala digit loop sirf `%`, `/` aur ek variable use karta hai.

### Optimal

```text
READ n          (64-bit)
total ← 0
WHILE n > 0:
    d ← n % 10
    total ← total + d
    n ← n / 10
PRINT total
```

Koi khaas case nahi hai. 0 ke liye loop kuch nahi karta aur 0 chhapta hai, jo sahi hai.

**Ek galat mod: `while (n > 9)`.** Kuch learners sochte hain: "jab `n` ek hi digit ho, to todne ko kuch nahi bacha, ruk jao." Tab loop tab khatam hota hai jab ek digit abhi bhi `n` ke andar hai. Wo digit pehla wala hai, aur wo kabhi nahi judta. 70925 ke liye ye 23 ki jagah 16 chhapta hai. 6 ke liye 0 chhapta hai. Tum loop ke baad `n` jodkar ise theek kar sakte ho, par `n > 0` likhna aur loop ko har digit lene dena zyada simple hai.

**Ek aur galat mod: `int` me padhna.** Loop bilkul sahi hai, par `n` ek `int` hai. 876543210987654321 jaise number ke liye padhna fail hota hai. C++ me `cin` tab `n` me 2147483647 daal deta hai, aur program 46 chhapta hai, jo 2147483647 ke digits ka jod hai. Sahi jawab 90 hai.

> **Note:** Digit loop ko `n` ke 0 hone tak chalna chahiye, isliye uski condition `n > 0` hai. Wo round jisme `n` ek hi digit hai, asli round hai: wo pehla digit sambhalta hai.

## Code likho

Submit karne se pehle ye jaancho:

- Kya `n` `long long` (C, C++) ya `long` (Java) hai? C me kya wo `%lld` se padha gaya hai?
- Kya condition `n > 0` hai, na ki `n > 9` aur na `n >= 0`?
- Kya har round pehle `n % 10` jodta hai, aur uske baad hi `n` ko 10 se bhaag deta hai?
- Kya `total` loop se pehle 0 se shuru hota hai?
- Kya `total` loop ke baad ek hi baar chhapta hai?

[[code-tabs]]

JavaScript me `Number` sirf lagbhag 15 se 16 digits theek rakhta hai, isliye 10^18 `BigInt` me rakha jaata hai. `BigInt` ke saath das ko `10n` aur zero ko `0n` likho. Ek digit chhota hota hai, isliye jodne se pehle `Number(n % 10n)` use wapas normal number bana deta hai.

## Jaancho aur seekho

Chalo pehle sample `70925` par code ka dry run karte hain.

[[visual:digit-sum-dry-run]]

| Round | n pehle | d = n % 10 | total baad me | n `/ 10` ke baad |
|---|---|---|---|---|
| 1 | 70925 | 5 | 5 | 7092 |
| 2 | 7092 | 2 | 7 | 709 |
| 3 | 709 | 9 | 16 | 70 |
| 4 | 70 | 0 | 16 | 7 |
| 5 | 7 | 7 | 23 | 0 |

Ab `n` 0 hai, `0 > 0` false hai, aur loop rukta hai. Program 23 chhapta hai. Round 5 dekho: `n` 7 tha, ek hi digit. `n > 9` wala loop is round se pehle ruk jaata aur 7 kho deta.

**Time complexity (samay) kya hai?** O(d), jahan `d` digits ki ginti hai: zyada se zyada 19 round, 10^18 ke liye bhi. Har round number 10 guna chhota hota hai, isliye loop bahut tez hai.

**Space complexity kya hai?** O(1): bas `n`, `d` aur `total`.

**Dilchasp observations.**

- Kisi number ke digits ka jod aur khud number, 9 se bhaag dene par ek hi remainder dete hain. 70925 ke liye: 70925 % 9 = 5, aur 23 % 9 = 5. Ye purana "nau nikaalne" wala check hai jo dukaandaar bills par lagate the.
- Zeros jod nahi badalte, par har zero ek round leta hai. 10^18 ko 1 ka jod dene me 19 round lagte hain.
- Yahi loop ka dhaancha digits ki ginti, sabse bada digit ya ulta number deta hai. Sirf wo line badalti hai jo `d` use karti hai.

**Aam galtiyan.**

- `while (n > 9)` likhna, jisse pehla digit kho jaata hai.
- `n` ko `int` me padhna, jisse lambe numbers galat jod dete hain.
- Digit lene se pehle bhaag dena, jisse aakhri digit kho jaata hai aur ant me ek 0 jud jaata hai.
- `while (n >= 0)` likhna, jisse loop kabhi khatam nahi hota, kyunki 0 / 10 = 0.
- `total` ko loop ke andar chhapna, jisse output me kai lines aa jaati hain.

> **Note:** Jab bhi digit loop likho, 6 jaisa 1 digit wala input test karo. Ye sabse chhota case hai jahan loop ko chalna hi hai, aur ye jaldi rukne wali condition ko pakad leta hai.

**Related problems.** `count-a-digit` yahi loop use karta hai, par jodne ki jagah un rounds ko ginta hai jahan digit ek chuna hua digit ho. `largest-and-smallest-digit` jod ki jagah sabse bada aur sabse chhota digit rakhta hai.

**Interview follow-up.** Ab Pooja ek digit ka lucky score chahti hai: digits jodo, phir us jod ke digits jodo, aur aise hi, jab tak ek digit na bache. Sabse bure case me 10^18 ke liye digit loop kitni baar chahiye hoga? Aur kya upar wala 9 se remainder ka fact bina kisi loop ke jawab de sakta hai?

**Digits ka jod `n > 0` tak `n % 10` jodta hai aur 10 se bhaag deta hai; `n` ko 64 bits me padho, aur aakhri round ko pehla digit lene do.**
