## Samasya

**Ek poora number `n` padho, 0 se 10^18 tak, aur ek digit `d`, 0 se 9 tak. Chhapo ki `n` ke kitne digits `d` ke barabar hain. Number 0 ek digit 0 hai.**

```text
Input:  60030 0
Output: 3
```

Ye lesson wala digit loop hai, ek aise counter ke saath jo sirf kuch rounds par badhta hai. Har round `n % 10` se aakhri digit dekhta hai, agar wo `d` ke barabar ho to use ginta hai, aur `n / 10` se use hata deta hai. Teen baarikiyan tay karti hain ki jawab sahi hai ya nahi: input 0, jahan loop kabhi nahi chalta, loop ke andar do lines ka kram, aur `n` ka size.

## Samasya samjho

**Input.** Ek line me `n`, wo serial number jo Murugan ko chhapna hai, aur `d`, wo digit jiske blocks wo nikaalta hai. Starter ne `n` ko 64-bit variable me aur `d` ko `int` me pehle se padh liya hai.

- Kya `n` 0 ho sakta hai? **Haan.** Wo `0` likha jaata hai. Isliye `d` = 0 ke liye jawab 1 hai, aur kisi aur `d` ke liye 0.
- Kya `n` 10^18 ho sakta hai? **Haan.** Usme 19 digits hain: ek 1 aur 18 zeros.
- Kya `n` ek `int` me aata hai? **Nahi.** `int` 2147483647 par ruk jaata hai. C aur C++ me `long long`, aur Java me `long` chahiye.
- Kya `d` 0 ho sakta hai? **Haan.** `n` ke beech ya aakhir ke zeros gine jaate hain, jaise 60030 ke teen zeros.

**Output.** Ek line me ek poora number: ginti, 0 se 18 tak.

**Process.** Agar `n` aur `d` dono 0 hain, to jawab 1 hai. Warna, jab tak `n` 0 se zyada hai, `n % 10` ko `d` se milao, milaan ho to gino, phir `n` ko 10 se bhaag do.

> **Note:** `n % 10` wo digit hai jise tum abhi dekh rahe ho, aur `n / 10` uske baayein ka sab kuch hai. Pehle dekho, phir hatao. Agar pehle hataoge, to jo digit chahiye tha wo ja chuka hoga.

## Hal tak pahuncho

Chalo kuch blocks haath se ginte hain, daayein se ek baar me ek digit.

**Udaharan 1:** `60030 0` → `3`

Kyun ye example? Ye pehla sample hai, aur `d` 0 hai. Digits 0, 3, 0, 0, 6 ke kram me nikalte hain. Pehla 0 number ka aakhri digit hai, aur baaki do beech me hain. Teeno gine jaate hain.

**Udaharan 2:** `7477 7` → `3`

Kyun ye example? Ye doosra sample hai. Digits 7, 7, 4, 7 ke kram me nikalte hain. Sabse pehla round hi milaan dhoondh leta hai. Jo loop dekhne se pehle bhaag de, wo ye 7 chhod dega aur 2 chhapega.

**Udaharan 3:** `0 0` → `1`

Kyun ye example? Ye khaas case hai. Condition `n > 0` shuru me hi false hai, isliye loop 0 round chalta hai aur `count` 0 rehta hai. Par ticket phir bhi ek `0` dikhata hai, isliye Murugan ko 1 block chahiye.

**Udaharan 4:** `0 9` → `0`

Kyun ye example? Ye dikhata hai ki khaas case sirf `d` = 0 ke liye hai. Number 0 me koi 9 nahi hai, isliye jawab 0 hi rehta hai. "Agar `n` 0 hai, to 1 chhapo" likhna yahan galat hoga.

**Observations.**

- Loop har digit ke liye ek baar chalta hai, zyada se zyada 19 baar, aur `count` unme se kuch rounds par badhta hai.
- Jawab kabhi digits ki ginti se zyada nahi ho sakta. 10^18 aur `d` = 0 ke liye wo 18 hai.
- 0 hi akela input hai jahan loop ek digit chhod deta hai, kyunki ye akela number hai jo aise digit se likha jaata hai jise loop kabhi nahi dekhta.
- `count` zyada se zyada 18 hai, isliye wo `int` ho sakta hai. Sirf `n` ko 64-bit hona chahiye.

### Brute force

`n` ko text me likho aur har character ko text me likhe `d` se milao:

```text
READ n and d as text
count ← 0
FOR each character c of n:
    IF c == d: count ← count + 1
PRINT count
```

0 ka text `"0"` hai, isliye ye tareeka `0 0` ko bhi bina khaas case ke sahi kar deta hai. Hamara test tool ise doosri raay ke roop me use karta hai. Par isme text ke tools chahiye jo tumne abhi nahi seekhe. Neeche wale loop ko sirf `%`, `/` aur ek counter chahiye.

### Optimal

```text
READ n (64-bit) and d
count ← 0
IF n == 0 AND d == 0: count ← 1
WHILE n > 0:
    IF n % 10 == d: count ← count + 1
    n ← n / 10
PRINT count
```

0 ke liye `if` sahi jawab set karta hai aur loop kuch nahi karta. Baaki har `n` ke liye `if` chhoot jaata hai aur loop har digit ko ek baar jaanchta hai.

**Ek galat mod: dekhne se pehle hatana.** Kuch learners loop ki pehli line `n = n / 10` likhte hain, aur phir `n % 10` jaanchte hain. Ab loop `n` ke nahi, `n / 10` ke digits dekhta hai. Aakhri digit kabhi nahi jaancha jaata. Usse bhi bura, aakhri round me `n` 0 ban jaata hai, aur `0 % 10` 0 hai, isliye `d` = 0 ke liye wo ek aisa zero ginta hai jo hai hi nahi. `5 5` ke liye ye 0 chhapta hai, aur `5 0` ke liye 1. Dono galat hain.

**Ek aur galat mod: 0 ko bhoolna.** Loop se pehle wale `if` ke bina har positive `n` sahi hai, par `0 0` 0 chhapta hai.

**Ek aur jaal: `int` me padhna.** `1000000000000000000 0` ke liye `n` ka padhna fail hota hai. C++ me `cin` `n` me 2147483647 rakhta hai aur ruk jaata hai, isliye `d` bhi kabhi nahi padha jaata. Program 2147483647 ke zeros ginta hai aur 0 chhapta hai. Sahi jawab 18 hai.

> **Note:** Khaas case `n` = 0 **aur** `d` = 0 hai. `n` = 0 aur kisi aur digit ke liye loop ka jawab 0 pehle se sahi hai.

## Code likho

Submit karne se pehle ye jaancho:

- Kya `n` `long long` (C, C++) ya `long` (Java) hai? C me kya wo `%lld` se padha gaya hai?
- Kya `0 0` 1 chhapta hai, aur `0 9` 0?
- Loop ke andar kya `n % 10` ko `d` se `n = n / 10` se pehle milaya jaata hai?
- Kya condition `n > 0` hai?
- Kya milaan par `count` bilkul 1 badhta hai, aur warna bilkul nahi?
- Kya `count` loop ke baad ek hi baar chhapta hai?

[[code-tabs]]

JavaScript me 10^18 `BigInt` me rakha jaata hai, isliye das `10n` hai aur zero `0n`. `d` chhota hai, isliye wo normal `Number` hi rehta hai. Isi liye code `d` se milane se pehle digit ko `Number(n % 10n)` se wapas badalta hai.

## Jaancho aur seekho

Chalo pehle sample `60030 0` par code ka dry run karte hain.

[[visual:count-digit-dry-run]]

| Round | n pehle | last = n % 10 | d ke barabar? | count baad me |
|---|---|---|---|---|
| 1 | 60030 | 0 | haan | 1 |
| 2 | 6003 | 3 | nahi | 1 |
| 3 | 600 | 0 | haan | 2 |
| 4 | 60 | 0 | haan | 3 |
| 5 | 6 | 6 | nahi | 3 |

Round 5 ke baad `n` 0 hai, aur loop rukta hai. Program 3 chhapta hai. Round 1 dekho: aakhri digit hi milaan tha. Jo loop digit pehle hata de, wo use kabhi nahi dekhta.

**Time complexity (samay) kya hai?** O(k), jahan `k` `n` ke digits ki ginti hai: zyada se zyada 19 round.

**Space complexity kya hai?** O(1): bas `n`, `d`, `last` aur `count`.

**Dilchasp observations.**

- Agar tum ye loop 10 baar chalao, 0 se 9 tak har `d` ke liye ek baar, to 10 ginti ka jod `n` ke digits ki ginti ke barabar hoga.
- Pehla digit kabhi 0 nahi hota, kyunki input me aage ke zeros nahi hain. Isliye `d` = 0 ke liye sirf beech aur aakhir ke digits milte hain.
- Milaan wale rounds lagaatar nahi hote. Loop ke andar ka `if` har round ka faisla alag se karta hai.

**Aam galtiyan.**

- `n % 10` jaanchne se pehle `n` ko 10 se bhaag dena.
- `0 0` ke liye 0 chhapna.
- Har `n` = 0 ke liye 1 chhapna, `0 9` ke liye bhi.
- `n` ko `int` me padhna, jisse lambe numbers galat ginti dete hain.
- `n % 10` ko `d` se milane ki jagah `n` ko `d` se milana.

> **Note:** Digit ginti ke achhe tests number ke kinaaron par hote hain: aakhri digit me milaan, pehle digit me milaan, aur number 0.

**Related problems.** `sum-of-digits-big` yahi loop use karta hai, par milaan ginne ki jagah har digit jodta hai. `reverse-number-long` yahi loop digits se ek naya number banane ke liye use karta hai.

**Interview follow-up.** Murugan 1 se `m` tak har ticket chhapta hai. Poore kaam ke liye `d` ke kitne blocks chahiye? Chhote `m` ke liye har ticket par loop chal jaata hai. 10^18 tak ke `m` ke liye, kya tum har jagah (ikaai, dahaai, saikda) ke liye gin sakte ho ki `d` wahan kitni baar aata hai?

**Digit ginne ke liye `n > 0` tak 10 se bhaag dene se pehle `n % 10` jaancho; `n` ko 64 bits me padho, aur `0 0` ko uska apna jawab 1 do.**
