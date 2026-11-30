## Samasya

**Ek poora number `n` padho, 1 se 10^18 tak. Uske saare digits ka guna chhapo. Ek bhi 0 digit guna ko 0 bana deta hai.**

```text
Input:  2345
Output: 120
```

Ye lesson wala digit loop hai, bas ek chhote badlaav ke saath: jodne ki jagah hum guna karte hain. Loop `n % 10` se aakhri digit leta hai, use use karta hai, aur `n / 10` se hata deta hai. Do baarikiyan tay karti hain ki jawab sahi hai ya nahi: guna ki shuruaati value, aur wo type jo use rakhta hai.

## Samasya samjho

**Input.** Ek poora number `n`, ticket ka number. Starter ne use pehle se `n` naam ke 64-bit variable me padh liya hai.

- Kya `n` 0 ho sakta hai? **Nahi.** Sabse chhota ticket 1 hai. Isliye loop hamesha kam se kam ek baar chalta hai.
- Kya `n` ke andar 0 digit ho sakta hai, jaise 507? **Haan.** Tab score 0 hai.
- Kya `n` 10^18 ho sakta hai? **Haan.** Wo 1 ke baad 18 zeros hai, isliye uska guna 0 hai.
- Guna kitna bada ho sakta hai? Sabse bada guna 18 nines se aata hai: 9^18 = 150094635296999121. Ye lagbhag 1.5 · 10^17 hai.

**Output.** Ek line me ek poora number: digits ka guna.

**Process.** `prod = 1` se shuru karo. Jab tak `n` 0 se zyada hai, `prod` ko aakhri digit se guna karo, phir wo digit hatao.

> **Note:** Guna 1 se shuru hona chahiye, kyunki 1 wo number hai jisse guna karne par kuch nahi badalta. Jod isi wajah se 0 se shuru hota hai: 0 jodne se kuch nahi badalta.

## Hal tak pahuncho

Chalo kuch tickets haath se guna karte hain, ek baar me ek digit, daayein se.

**Udaharan 1:** `2345` → `120`

Kyun ye example? Ye pehla sample hai. Digits 5, 4, 3, 2 ki tarah nikalte hain. Guna 5, 20, 60, 120 banta hai. Guna ke liye kram maayne nahi rakhta, isliye daayein se padhna theek hai.

**Udaharan 2:** `507` → `0`

Kyun ye example? Ye doosra sample hai. Digits 7, 0, 5 hain. 7 ke baad guna 7 hai. Phir 0 use 0 bana deta hai, aur koi use wapas nahi la sakta. Kahin bhi 0 ho to 0 milta hai.

**Udaharan 3:** `7` → `7`

Kyun ye example? Isme ek digit hai. Loop ek baar chalta hai: `prod` = 1 · 7 = 7. Phir `n` 0 ho jaata hai aur loop rukta hai. 1 digit wale ticket ka score uska apna digit hai.

**Udaharan 4:** `999999999999999999` → `150094635296999121`

Kyun ye example? Ye sabse bada sambhav guna hai. Nau guna nau, 18 baar, yaani 9^18. `int` 2147483647 par ruk jaata hai, jo sirf lagbhag 2 · 10^9 hai. Sirf 10 nines ka guna, 3486784401, bhi uske liye bahut bada hai.

**Observations.**

- Har digit bilkul ek baar milta hai, isliye loop har digit ke liye ek baar chalta hai.
- Guna 1 se neeche nahi girta jab tak koi digit 0 na ho. Tab wo hamesha ke liye 0 hai.
- Digit 1 guna ko nahi badalta. Isliye 111111111111111111 se 1 milta hai.
- Sirf guna aur `n` ko 64 bits chahiye. Har digit `d` 0 se 9 tak hai.

### Brute force

Number ko text maano aur uske characters ka guna karo:

```text
READ n as text
prod ← 1
FOR each character ch in the text:
    prod ← prod × (ch as a number)
PRINT prod
```

Python me ye aasan hai, kyunki `int(ch)` `"4"` ko 4 bana deta hai aur Python ke numbers kabhi overflow nahi hote. Hamara test tool ise checker ki tarah use karta hai. Par ye digit loop ka hisaab chhod deta hai, jo is chapter ka hunar hai. C me aisa chhota raasta nahi hai.

### Optimal

```text
READ n          (64-bit)
prod ← 1
WHILE n > 0:
    d ← n mod 10
    prod ← prod × d
    n ← n / 10
PRINT prod      (64-bit)
```

Har round teen kaam karta hai: aakhri digit lo, use guna karo, use hatao. Jab `n` 0 par pahunchta hai, saare digits use ho chuke hain, aur `prod` me jawab hai.

**Ek galat mod: 0 se shuru karna.** Lesson ka digit jod `sum = 0` se shuru hota hai. Wo aadat copy karke `prod = 0` likhna aasan hai. Par 0 guna kuch bhi 0 hai. Tab program har ticket ke liye 0 chhapta hai. Ye sample 507 bhi paas kar leta hai, jo bug ko chhupa deta hai. Sample 2345 use pakadta hai: 120 ki jagah 0.

**Ek aur galat mod: `int` guna.** Loop sahi hai, par `prod` ek `int` hai. Chhote tickets ke liye ye chalta hai. `99999999999` ke liye sahi guna 31381059609 hai, jo 2147483647 se zyada hai. Java me value chupchaap ghoom jaati hai aur ek ajeeb number chhapta hai. C aur C++ me bhi nateeja utna hi galat hai. Koi error nahi aata, isliye sirf bahut se bade digits wala test hi ise dikhata hai.

> **Note:** Type chunne se pehle poochho: "Ye variable sabse badi kaunsi value le sakta hai?" Yahan wo 9^18 hai, lagbhag 1.5 · 10^17. 64-bit type lagbhag 9.2 · 10^18 tak rakhta hai, isliye ye surakshit hai.

**Kya hum 0 par jaldi ruk sakte hain?** Haan: ek baar `prod` 0 ho gaya, to 0 hi rehta hai. Par ye chapter abhi `break` use nahi karta, aur loop waise bhi zyada se zyada 19 round chalta hai. Yahan jaldi rukne se kuch khaas nahi bachta.

## Code likho

Submit se pehle ye check karo:

- Kya `n` ek `long long` (C, C++) ya `long` (Java) hai? C me, kya wo `%lld` se padha aur chhapa gaya hai?
- Kya `prod` 1 se shuru hota hai?
- Kya `prod` bhi 64-bit hai, `int` nahi?
- Kya har round `n % 10` leta hai, guna karta hai, aur phir `n / 10` karta hai?
- Kya condition `n > 0` hai?
- Kya guna ek baar, loop ke baad, chhapta hai?

[[code-tabs]]

JavaScript me ek `Number` sirf lagbhag 15 se 16 digits tak bilkul sahi rakhta hai. 10^18 aur 9^18 dono usse aage hain, isliye code `BigInt` use karta hai: das ko `10n` aur shuruaati value ko `1n` likho.

## Jaancho aur seekho

Chalo code ko pehle sample, `2345`, par dry-run karte hain.

[[visual:product-dry-run]]

| Round | pehle n | d | baad me prod | baad me n |
|---|---|---|---|---|
| 1 | 2345 | 5 | 5 | 234 |
| 2 | 234 | 4 | 20 | 23 |
| 3 | 23 | 3 | 60 | 2 |
| 4 | 2 | 2 | 120 | 0 |

Ab `n` 0 hai, `0 > 0` false hai, aur loop rukta hai. Program 120 chhapta hai. Ye baayein se daayein likhe 2 · 3 · 4 · 5 = 120 se milta hai.

**Time complexity (samay) kya hai?** O(d), jahan `d` digits ki ginti hai: 10^18 ke liye bhi zyada se zyada 19 round. Har round kuch saste kadam hai.

**Space complexity kya hai?** O(1): bas `n`, `d` aur `prod`.

**Dilchasp observations.**

- Tests wahan baithe hain jahan bugs chhupte hain: aakhir me 0 (10), beech me zeros (100000000000000001), saare ones, sabse bada `int`, aur nines ki lambi line jo 32-bit guna tod deti hai.
- Ek hi loop ka dhaancha ginti, jod, sabse bada digit ya guna deta hai. Sirf shuruaati value aur ek line badalti hai. Lesson ki ye table yaad rakhne laayak hai.
- 10^18 me 0 hai, isliye sabse bada input sabse bada guna nahi deta. Sabse bada guna sabse bade digits se aata hai, sabse bade number se nahi.

**Aam galtiyan.**

- `prod` ko 0 se shuru karna, jisse har jawab 0 aata hai.
- `prod` ko `int` me rakhna, jisse bade digits wale lambe tickets ghoom jaate hain.
- C me `%lld` ki jagah `%d` se chhapna.
- Digit use karne se pehle hata dena, jisse aakhri digit kho jaata hai aur ek nakli 0 digit aa sakta hai.
- Jahan `n / 10` hona chahiye wahan `n % 10` likhna, jisse `n` kabhi chhota nahi hota aur loop kabhi khatam nahi hota.

> **Note:** Pehle khaas digits test karo: 0 aur 1. 0 jawab ko 0 banaye, aur 1 kuch na badle. Agar dono theek chalte hain, to loop bahut sambhav hai ki sahi hai.

**Related problems.** `even-odd-digit-count` unhi digits par chalta hai par har ek ko 2 counters me se ek me daalta hai. `armstrong-number-check` bhi guna karta hai, par wo har digit ko ek power tak le jaata hai aur nateeje jodta hai.

**Interview follow-up.** Sirf non-zero digits ka guna kaise nikaaloge, taaki 507 se 35 mile? Loop ke andar sirf tab guna karo jab `d` 0 na ho. Phir poochho: sirf zeros wale ticket ko kya milna chahiye, aur tumhari shuruaati value 1 uske liye kya chhapti hai?

**`prod = 1` aur `n > 0` tak `prod = prod * (n % 10)` se digits ka guna karo; `n` aur `prod` dono ko 64 bits me rakho.**
