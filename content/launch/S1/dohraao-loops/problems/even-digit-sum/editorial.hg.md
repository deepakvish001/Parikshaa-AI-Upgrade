## Samasya

**Sukmati ka bill number `n` 0 se 10^18 ke beech hai. `n` ka har digit dekho. Sirf even digits (0, 2, 4, 6 aur 8) jodo aur sum chhapo. 0 digit even gina jaata hai par kuch nahi jodta. Agar `n` 0 hai, to 0 chhapo.**

```text
Input:  4812
Output: 14
```

Ye problem module ke do loop ideas milati hai. Pehla hai digit loop: `while (n > 0)` ke andar `% 10` aur `/ 10`. Doosra hai loop ke andar ek filter: ek `if` jo sirf kuch digits ko total me aane deta hai.

## Samasya samjho

**Input.** Ek poora number `n`, jo aapke liye pehle se ek 64-bit variable me padha hua hai.

- Kya `n` 2^31 − 1 ke paar ja sakta hai? **Haan.** Ye 10^18 jitna bada ho sakta hai, jisme 19 digits hain. Isliye `n` ko `long long` (C, C++) ya `long` (Java) hona chahiye. JavaScript me starter ise `BigInt` ki tarah padhta hai, kyunki 10^18 2^53 se zyada hai.
- Kya 0 even digit hai? **Haan.** 0 % 2 ka jawab 0 hai. Par 0 jodne se total nahi badalta, isliye jawab par koi farak nahi padta.
- Agar `n` me ek bhi even digit na ho, jaise 13579? Tab kuch nahi judta aur jawab **0** hai.
- Agar `n` 0 ho? Loop `while (n > 0)` ek baar bhi nahi chalta. Total 0 rehta hai, aur 0 hi sahi jawab hai. Koi special `if` nahi chahiye.
- Jawab kitna bada ho sakta hai? Sabse bada 888888888888888888 (18 eights) ka hai: 18 × 8 = 144. Total chhota hai, par `n` nahi.

**Output.** Ek poora number: even digits ka sum.

> **Note:** Sum ke liye digits ka order maayne nahi rakhta. Loop unhe right se left dekhta hai (aakhri digit pehle), aur ye theek hai. `n` ko kabhi reverse karne ki zaroorat nahi.

## Hal tak pahuncho

Module ka digit loop `n` ko ek ek digit karke kholta hai:

- `d = n % 10` aakhri digit hai.
- `n = n / 10` us digit ko hata deta hai.
- Jab tak `n > 0` hai, dohraao.

Is loop ke andar hum ek `if (d % 2 == 0)` jodte hain. Tabhi `d` `total` me jaata hai.

**Udaharan 1:** `n = 4812` → `14`

Kyun ye example? Ye pehla sample hai. Loop 2, 1, 8, 4 dekhta hai. 1 odd hai aur chhoot jaata hai. 2 + 8 + 4 = 14. Ye ye bhi dikhata hai ki sabse left wala digit (4) bhi gina jaana chahiye.

**Udaharan 2:** `n = 20406` → `12`

Kyun ye example? Ye doosra sample hai, teen 0 digits ke saath. 0 even test paas karte hain par kuch nahi jodte: 6 + 0 + 4 + 0 + 2 = 12. Yahan sabse left digit 2 hai, aur jo loop ek step pehle ruk jaata hai wo ise kho deta hai aur 10 chhaapta hai.

**Udaharan 3:** `n = 0` → `0`

Kyun ye example? Ye sabse chhota input hai. `while` loop zero baar chalta hai, aur total 0 waise hi chhap jaata hai.

**Udaharan 4:** `n = 13579` → `0`

Kyun ye example? Har digit odd hai. Jo program galti se odd digits jodta hai wo yahan 25 chhaapta hai, isliye ye ek input us galti ko saaf dikhata hai.

| Pass | Pehle n | d = n % 10 | even? | Baad me total |
|---|---|---|---|---|
| 1 | 4812 | 2 | haan | 2 |
| 2 | 481 | 1 | nahi | 2 |
| 3 | 48 | 8 | haan | 10 |
| 4 | 4 | 4 | haan | 14 |

**Observations.**

- Passes ki ginti `n` ke digits ki ginti hai: zyada se zyada 19.
- Aakhri pass me `n` ek single digit hai. Condition `n > 0` ko us pass ko bhi chalne dena chahiye.
- `total` "sirf kuch jodo" type ka counter hai, isliye ye loop se pehle 0 se shuru hota hai.

### Brute force

`n` ko text ki tarah padho aur uske characters par left se right chalo. Har character ko digit banao aur even ho to jodo.

```text
READ n as text
total ← 0
FOR EACH character ch OF n:
    d ← the digit value of ch
    IF d is 0, 2, 4, 6 or 8:
        total ← total + d
PRINT total
```

Ye sahi hai, aur text kabhi overflow nahi hota. Par ye text use karta hai, jo is module ne nahi sikhaya, aur ye wo digit loop chhod deta hai jiske baare me ye revision hai.

### Optimal

```text
READ n                      (64-bit)
total ← 0
WHILE n > 0:
    d ← n % 10
    IF d % 2 = 0:
        total ← total + d
    n ← n / 10
PRINT total
```

**Ek galat mod: `while (n > 9)`.** Kuch learners ye likhte hain kyunki "loop aakhri digit par rukna chahiye". Par jab `n` single digit ban jaata hai, loop us digit ko dekhne se pehle hi ruk jaata hai. Sabse left digit kho jaata hai. 4812 ke liye ye 10 chhaapta hai, aur 8 ke liye 0.

**Ek aur galat mod: `if (d % 2 == 1)`.** Test ulta ho gaya, isliye odd digits judte hain. Pehle sample ke liye ye 1 chhaapta hai.

> **Note:** Digit loop ke liye safe condition `n > 0` hai. Ise 1 digit wale number par check karo: `n = 8` par body bilkul ek baar chalni chahiye.

## Code likho

Submit karne se pehle ye check karo:

- Kya `n` 64 bits me hai (`long long`, `long`, JavaScript me `BigInt`)?
- Kya `total` loop se pehle 0 se shuru hota hai?
- Kya loop condition `n > 0` hai, `n > 9` nahi aur `n >= 10` nahi?
- Kya test `d % 2 == 0` hai?
- Kya `n = 0` par `0` chhapta hai?
- Kya samples `14` aur `12` chhaapte hain?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:even-digit-dry-run]]

| n | d | joda? | total |
|---|---|---|---|
| 4812 | 2 | haan | 2 |
| 481 | 1 | nahi | 2 |
| 48 | 8 | haan | 10 |
| 4 | 4 | haan | 14 |

Chauthe pass ke baad `n / 10` se `n` 0 ban jaata hai, loop rukta hai, aur 14 chhapta hai.

**Time complexity (samay) kya hai?** O(n ke digits ki ginti). Ye zyada se zyada 19 passes hain, isliye kisi bhi allowed `n` ke liye ye turant hai. Brute force bhi har digit par ek step leta hai.

**Space complexity kya hai?** O(1): bas `n`, `d` aur `total`.

**Interesting observations.**

- Total ko kabhi 64 bits nahi chahiye (zyada se zyada 144), par `n` ko chahiye. Ek program ke do variables ko alag types chahiye ho sakte hain.
- 10^18 sabse bada input hai, aur uska jawab 0 hai: usme ek 1 aur atharah 0 hain.

**Common mistakes.**

- `while (n > 9)` likhna aur sabse left digit kho dena.
- Test ulta karke odd digits jodna.
- `n` ko 32-bit `int` me rakhna: 9999999999 jaisa bill number usme aata hi nahi, aur read galat ho jaata hai.
- `n = 0` ke liye ek special case jodna jo kuch nahi chhaapta. Seedha loop pehle se 0 chhaapta hai.

> **Note:** Digit loop ko teen inputs se test karo: 0, ek single digit, aur sabse bada number. Ye teen is module ke lagbhag har digit-loop bug ko pakad lete hain.

**Related problems.** `sum-of-digits-big` isi loop se 64-bit number ke saare digits jodti hai. `even-odd-digit-count` digits jodne ki jagah even aur odd digits ginti hai. `product-of-digits` digits ka guna karti hai, jahan 0 jawab badal deta hai.

**Interview follow-up.** Agar aapko ye bhi chhapna ho ki kitne even digits the? `total` ke saath ek doosra counter `cnt` rakho aur usi `if` ke andar usme 1 jodo. Ek loop ek saath kai counters bhar sakta hai.

**`n > 0` tak `% 10` aur `/ 10` se digits lo, digit tabhi jodo jab `d % 2 == 0` ho, aur `n` ko 64 bits me rakho.**
