## Samasya

**Ek poora number `n` padho, 0 se 10^18 tak. Uska sabse bada digit aur sabse chhota digit chhapo, ek space se alag. 0 ke liye `0 0` chhapo.**

```text
Input:  52374
Output: 7 2
```

Ye lesson wala digit loop hai, jod ki jagah do "ab tak ka best" variables ke saath. Har round `n % 10` se aakhri digit leta hai, use ab tak ke sabse bade aur sabse chhote se milata hai, aur `n / 10` se use hata deta hai. Mushkil hissa loop nahi hai. Mushkil ye chunna hai ki do variables kahan se shuru hon, aur ye pakka karna ki pehle digit ko uska round mile.

## Samasya samjho

**Input.** Ek poora number `n`, wo number jo Wanshan bolta hai. Starter ne use pehle se `n` naam ke 64-bit variable me padh liya hai.

- Kya `n` 0 ho sakta hai? **Haan.** Uska akela digit 0 hai, isliye jawab `0 0` hai.
- Kya `n` 10^18 ho sakta hai? **Haan.** Uske digits ek 1 aur 18 zeros hain, isliye jawab `1 0` hai.
- Kya `n` ek `int` me aata hai? **Nahi.** `int` 2147483647 par ruk jaata hai. C aur C++ me `long long`, aur Java me `long` chahiye.
- Kya saare digits ek jaise ho sakte hain? **Haan.** 55555 ke liye jawab `5 5` hai.

**Output.** Ek line me 2 digits: pehle sabse bada, phir ek space, phir sabse chhota.

**Process.** `largest` ko 0 se aur `smallest` ko 9 se shuru karo. Jab tak `n` 0 se zyada hai, `d = n % 10` lo. Agar `d` `largest` se bada hai, to wo naya `largest` ban jaata hai. Agar `d` `smallest` se chhota hai, to wo naya `smallest` ban jaata hai. Phir `n` ko 10 se bhaag do.

> **Note:** "Ab tak ka best" variable aisi value se shuru hona chahiye jise pehla asli digit hamesha hara sake. Koi digit 0 se kam nahi, isliye `largest = 0` safe hai. Koi digit 9 se zyada nahi, isliye `smallest = 9` safe hai. `smallest` ko 0 se shuru karna safe nahi, kyunki koi digit kabhi 0 se chhota nahi ho sakta.

## Hal tak pahuncho

Chalo kuch quiz numbers haath se padhte hain, daayein se digit dar digit.

**Udaharan 1:** `52374` → `7 2`

Kyun ye example? Ye pehla sample hai, jisme koi 0 nahi hai. Digits 4, 7, 3, 2, 5 ke kram me nikalte hain. `largest` 4, phir 7 banta hai. `smallest` 4, 3, phir 2 banta hai. 0 se shuru hone wala `smallest` kabhi nahi hilega aur `7 0` chhapega.

**Udaharan 2:** `80706` → `8 0`

Kyun ye example? Ye doosra sample hai. Sabse bada digit, 8, pehla digit hai, aur wo bilkul aakhri round me nikalta hai. Jo loop ek round pehle ruk jaaye, wo use kabhi nahi dekhta aur `7 0` chhapta hai.

**Udaharan 3:** `0` → `0 0`

Kyun ye example? Ye khaas case hai. Condition `n > 0` turant false hai, isliye loop 0 round chalta hai. `largest` abhi bhi 0 hai, jo sahi hai. Par `smallest` abhi bhi 9 hai, jo galat hai. Loop se pehle ek line ise theek kar deti hai.

**Udaharan 4:** `7` → `7 7`

Kyun ye example? 1 digit wala number wahi digit do baar deta hai. Loop bilkul ek baar chalta hai, aur us ek round me dono `if` true hain. Isi liye code do alag `if` use karta hai, ek `if` aur ek `else` nahi.

**Observations.**

- Loop har digit ke liye ek baar chalta hai, zyada se zyada 19 baar.
- Pehle round me dono variables hamesha badalte hain, jab tak digit 0 (`largest` ke liye) ya 9 (`smallest` ke liye) na ho.
- Digits ke kram se fark nahi padta. Daayein se baayein wahi jawab deta hai jo baayein se daayein.
- Dono jawab ek-ek digit hain, isliye `int` me aate hain. Sirf `n` ko 64-bit hona chahiye.

### Brute force

`n` ko text me likho. 9 se neeche 0 tak har digit aazmao, aur pehle wale par ruko jo text me aata hai: wahi sabse bada hai. Phir sabse chhote ke liye 0 se upar 9 tak har digit aazmao:

```text
READ n as text
FOR x FROM 9 DOWN TO 0:
    IF x appears in n: largest ← x, stop
FOR x FROM 0 UP TO 9:
    IF x appears in n: smallest ← x, stop
PRINT largest, smallest
```

Ye chalta hai, 0 ke liye bhi, aur hamara test tool ise doosri raay ke roop me use karta hai. Par ye poora text 20 baar tak padhta hai, aur isme text ke tools chahiye jo tumne abhi nahi seekhe. Neeche wala loop har digit ek baar padhta hai.

### Optimal

```text
READ n          (64-bit)
largest ← 0
smallest ← 9
IF n == 0: smallest ← 0
WHILE n > 0:
    d ← n % 10
    IF d > largest:  largest ← d
    IF d < smallest: smallest ← d
    n ← n / 10
PRINT largest, " ", smallest
```

**Ek galat mod: `smallest = 0`.** Dono variables ko 0 se shuru karna natural lagta hai. `largest` ke liye ye theek hai. `smallest` ke liye check `d < smallest` poochta hai "kya ye digit 0 se kam hai?", aur jawab hamesha nahi hai. Isliye har input ke liye `smallest` 0 hi rehta hai. Program 80706 par sahi dikhta hai, jisme sach me 0 hai, aur 52374 par fail hota hai.

**Ek aur galat mod: `while (n > 9)`.** Loop tab ruk jaata hai jab ek digit abhi bhi `n` ke andar hai. Wo digit pehla wala hai, aur use kabhi milaya nahi jaata. 80706 ke liye 8 kho jaata hai, aur program `7 0` chhapta hai.

**Ek aur jaal: `int` me padhna.** 3333333333 ke liye padhna fail hota hai, aur C++ `n` me 2147483647 daal deta hai. Program phir 2147483647 ke digits chhapta hai: `3 3` ki jagah `8 1`.

> **Note:** Loop ke andar do alag `if` use karo. `if ... else if` ke saath, jo digit naya sabse bada aur naya sabse chhota dono ho, jaise 7 ka akela digit, wo sirf ek ko update karega.

## Code likho

Submit karne se pehle ye jaancho:

- Kya `n` `long long` (C, C++) ya `long` (Java) hai? C me kya wo `%lld` se padha gaya hai?
- Kya `largest` 0 se aur `smallest` 9 se shuru hota hai?
- Kya `n` = 0 `0 0` chhapta hai, `0 9` nahi?
- Kya condition `n > 0` hai, taaki pehle digit ko uska round mile?
- Kya dono checks do alag `if` hain?
- Kya pehle sabse bada chhapta hai, phir ek space, phir sabse chhota?

[[code-tabs]]

JavaScript me 10^18 `BigInt` me rakha jaata hai, isliye das `10n` hai aur zero `0n`. Har digit ko `Number(n % 10n)` se wapas normal number banaya jaata hai, taaki use `largest` aur `smallest` se milaya ja sake.

## Jaancho aur seekho

Chalo pehle sample `52374` par code ka dry run karte hain.

[[visual:max-min-digit-dry-run]]

| Round | n pehle | d | largest baad me | smallest baad me |
|---|---|---|---|---|
| 1 | 52374 | 4 | 4 | 4 |
| 2 | 5237 | 7 | 7 | 4 |
| 3 | 523 | 3 | 7 | 3 |
| 4 | 52 | 2 | 7 | 2 |
| 5 | 5 | 5 | 7 | 2 |

Round 5 ke baad `n` 0 hai, aur loop rukta hai. Program `7 2` chhapta hai. Round 1 me dono variables apni shuruaati values 0 aur 9 se hat gaye. Ye achhi shuruaati values ki pehchaan hai.

**Time complexity (samay) kya hai?** O(k), jahan `k` digits ki ginti hai: zyada se zyada 19 round.

**Space complexity kya hai?** O(1): bas `n`, `d`, `largest` aur `smallest`.

**Dilchasp observations.**

- Man me tum jaldi ruk sakte ho: jab `largest` 9 aur `smallest` 0 ho jaaye, to kuch bhi unhe badal nahi sakta. Jo tools tum jaante ho unke saath loop bas ant tak chalta hai, jo phir bhi zyada se zyada 19 round hai.
- Antar `largest - smallest` tabhi 0 hota hai jab saare digits ek jaise hon.
- Yahi "ab tak ka best" idea kisi bhi values ki list par chalta hai, sirf digits par nahi. Sirf shuruaati values badalti hain.

**Aam galtiyan.**

- `smallest` ko 0 se shuru karna, jisse wo hamesha 0 rehta hai.
- `while (n > 9)` likhna, jisse pehla digit kabhi milaya nahi jaata.
- `n` = 0 bhoolna, jisse `0 9` chhapta hai.
- `else if` use karna, jisse 1 digit wala number galat jodi deta hai.
- `n` ko `int` me padhna, jisse lambe numbers `8 1` dete hain.
- Sabse chhota pehle chhapna.

> **Note:** Aisa number test karo jisme koi 0 na ho, jaise 4365. Yahi input 0 se shuru hone wale `smallest` ko pakadta hai.

**Related problems.** `count-a-digit` yahi loop ek counter ke saath use karta hai. `palindrome-number-check` yahi loop `n` ka ulta banane aur use ek copy se milane ke liye use karta hai.

**Interview follow-up.** Ab Wanshan doosra sabse bada digit bhi chahta hai, jahan dono ek hi digit ho sakte hain agar wo do baar aaye: 52374 ke liye wo 5 hai, aur 7477 ke liye 7. Tum do "ab tak ka best" variables kaise rakhoge, aur naya digit aane par unhe kis kram me update karoge?

**`largest` ko 0 aur `smallest` ko 9 se shuru karo, `n > 0` tak har `n % 10` ko milao, aur `n` = 0 ko uska apna `smallest` 0 do.**
