## Samasya

**Ek poora number `n` padho, 0 se 10^18 tak. Chhapo ki normal tarah likhne par, bina aage ke zeros ke, usme kitne digits hain. Number 0 me 1 digit hai.**

```text
Input:  86400
Output: 5
```

Ye lesson wala classic digit loop hai. Har round `n / 10` se aakhri digit hataata hai aur use ginta hai. Jab kuch nahi bachta, counter me digits ki ginti hoti hai. Do baarikiyan tay karti hain ki jawab sahi hai ya nahi: number 0, jahan loop kabhi nahi chalta, aur `n` ka size, jise 64-bit type chahiye.

## Samasya samjho

**Input.** Ek poora number `n`, wo number jo Dhaval ko board par dikhana hai. Starter ne use pehle se `n` naam ke 64-bit variable me padh liya hai.

- Kya `n` 0 ho sakta hai? **Haan.** Wo `0` likha jaata hai, isliye use 1 tile chahiye.
- Kya `n` 10^18 ho sakta hai? **Haan.** Wo 1 ke baad 18 zeros hai: 19 digits.
- Kya `n` ek `int` me aata hai? **Nahi.** `int` 2147483647 par ruk jaata hai, jisme sirf 10 digits hain. C aur C++ me `long long`, aur Java me `long` chahiye.
- Kya `n` me aage zeros ho sakte hain, jaise `007`? **Nahi.** Input me kabhi nahi hote, isliye har digit ginta hai.

**Output.** Ek line me ek poora number: digits ki ginti, 1 se 19 tak.

**Process.** Agar `n` 0 hai, to jawab 1 hai. Warna, jab tak `n` 0 se zyada hai, use 10 se bhaag do aur counter me 1 jodo.

> **Note:** 10 se integer division aakhri digit phenk deta hai: 86400 / 10 = 8640. Har division daayein se bilkul ek digit hataata hai, isliye `n` ke 0 hone tak jitne division hote hain, utne hi digits hain.

## Hal tak pahuncho

Chalo kuch numbers haath se kaatte hain, ek baar me ek digit.

**Udaharan 1:** `86400` → `5`

Kyun ye example? Ye pehla sample hai, ek din ke seconds ki ginti. 86400, 8640, 864, 86, 8, phir 0: 5 kaat. Ye ye bhi dikhata hai ki number ke beech ya aakhir ke zeros bhi digits hain.

**Udaharan 2:** `7` → `1`

Kyun ye example? Ye doosra sample hai. Ek kaat, 7 / 10 = 0, aur loop khatam. 1 digit wale number ko bilkul 1 round chahiye.

**Udaharan 3:** `0` → `1`

Kyun ye example? Ye khaas case hai. Condition `n > 0` shuru me hi false hai, isliye loop 0 round chalta hai aur counter 0 rehta hai. Par board phir bhi ek `0` dikhata hai, isliye jawab 1 hai.

**Udaharan 4:** `1000000000000000000` → `19`

Kyun ye example? Ye sabse bada input hai, 10^18. Ye `int` me store nahi ho sakta. Agar tum ise `int` me padhoge, to loop shuru hone se pehle hi value galat hogi.

**Observations.**

- Loop har digit ke liye ek baar chalta hai. `d` digits wale number ko `d` round chahiye.
- Loop `n` ko badal deta hai. Loop ke baad `n` 0 hai. Yahan ye theek hai, kyunki hamein sirf ginti chahiye.
- 0 hi akela input hai jiske liye loop galat ginti deta hai. Baaki har `n` kam se kam 1 hai, aur loop kam se kam ek baar chalta hai.
- Jawab chhota hai (zyada se zyada 19), isliye `count` ek `int` ho sakta hai. Sirf `n` ko 64-bit hona chahiye.

### Brute force

Number ko text banao aur uske characters gino:

```text
READ n
PRINT length of (n written as text)
```

Python me ye `len(str(n))` hai, aur ye 0 ke liye bhi 1 deta hai, kyunki `str(0)` `"0"` hai. Hamara test tool ise checker ki tarah use karta hai. Par ye wo hisaab chhupa deta hai jo digit loop sikhata hai, aur C me aisa bana-banaya tool nahi hai. Neeche wala loop sirf `/` aur ek counter se kaam karta hai.

### Optimal

```text
READ n          (64-bit)
count ← 0
IF n == 0: count ← 1
WHILE n > 0:
    n ← n / 10
    count ← count + 1
PRINT count
```

`if` loop se pehle 0 ko sambhalta hai. 0 ke liye phir loop kuch nahi karta, aur `count` pehle se 1 hai. Har doosre number ke liye `if` chhoot jaata hai aur loop digits ginta hai.

**Ek galat mod: 0 bhoolna.** `if` ke bina program chhota hai aur poora dikhta hai. Har positive number ke liye ye sahi hai. Par `n` = 0 ke liye ye 0 chhapta hai, kyunki loop kabhi nahi chalta. Jis board ko 0 tiles chahiye wo kuch dikha hi nahi sakta, isliye jawab saaf galat hai.

**Ek aur galat mod: `int` me padhna.** Loop bilkul sahi hai, par `n` ek `int` hai. 12345678901234 jaise number ke liye read fail hota hai. C++ me tab `cin` `n` me 2147483647 daal deta hai, aur program 14 ki jagah 10 chhapta hai. 10 se zyada digits wale har number ki ginti galat aati hai.

**Ek aur jaal: `while (n >= 0)`.** Ye surakshit dikhta hai, kyunki ye "0 ko shaamil karta hai". Par jaise hi `n` 0 par pahunchta hai, wo 0 hi rehta hai, kyunki 0 / 10 = 0. Condition hamesha true rehti hai, aur judge Time Limit Exceeded kehta hai.

> **Note:** Digit loop ko `n` ke 0 hone par rukna chahiye, isliye uski condition `n > 0` (ya `n != 0`) hai. Input 0 ko alag se, loop se pehle, sambhalo.

## Code likho

Submit se pehle ye check karo:

- Kya `n` ek `long long` (C, C++) ya `long` (Java) hai? C me, kya wo `%lld` se padha gaya hai?
- Kya program `n` = 0 ke liye 1 chhapta hai?
- Kya condition `n > 0` hai, `n >= 0` nahi?
- Kya har round `n` ko 10 se bhaag deta hai aur `count` me bilkul 1 jodta hai?
- Kya positive `n` ke liye `count` 0 se shuru hota hai?
- Kya ginti ek baar, loop ke baad, chhapti hai?

[[code-tabs]]

JavaScript me ek `Number` sirf lagbhag 15 se 16 digits tak bilkul sahi rakhta hai, isliye 10^18 ko `BigInt` me rakha gaya hai. `BigInt` ke saath das ko `10n` aur zero ko `0n` likho.

## Jaancho aur seekho

Chalo code ko pehle sample, `86400`, par dry-run karte hain.

[[visual:digits-dry-run]]

| Round | pehle n | `/ 10` ke baad n | baad me count |
|---|---|---|---|
| 1 | 86400 | 8640 | 1 |
| 2 | 8640 | 864 | 2 |
| 3 | 864 | 86 | 3 |
| 4 | 86 | 8 | 4 |
| 5 | 8 | 0 | 5 |

Ab `n` 0 hai, `0 > 0` false hai, aur loop rukta hai. Program 5 chhapta hai. Dhyaan do ki 86400 ke aakhir ke zeros bhi baaki digits ki tarah gine gaye.

**Time complexity (samay) kya hai?** O(d), jahan `d` digits ki ginti hai: 10^18 ke liye bhi zyada se zyada 19 round. Har round ek digit hataane wala loop bahut tez hai, kyunki number har round 10 guna chhota hota hai.

**Space complexity kya hai?** O(1): bas `n` aur `count`.

**Dilchasp observations.**

- Rounds ki ginti digits ki ginti ke saath badhti hai, `n` ke size ke saath nahi. 10^9 se 10^18 jaane par round sirf dugne hote hain, 10 se 19.
- 10^(d−1) se 10^d − 1 tak ke har number me `d` digits hain. Isliye 100 aur 999 dono 3 dete hain, aur chhalaang 10, 100, 1000 aur aage par hoti hai. Acche tests inhi chhalaangon par hote hain: 9 aur 10, 99 aur 100.
- Loop digits daayein se ginta hai. Aage ke sawaal yahi loop digits jodne, ulatne ya check karne ke liye use karte hain.

**Aam galtiyan.**

- `n` = 0 ke liye 0 chhapna.
- `n` ko `int` me padhna, jisse lambe numbers 10 dete hain.
- `while (n >= 0)` likhna, jisse loop kabhi khatam nahi hota.
- `n / 10` ki jagah `n % 10` use karna, jisse `n` kabhi 0 tak chhota nahi hota.
- `float` ya `double` division use karna, jisse `n` kabhi bilkul 0 nahi banta.
- `count` loop ke andar chhapna, jisse output me bahut si lines aati hain.

> **Note:** Jab sawaal koi khaas value de, jaise yahan 0, to use sabse pehle test karo. Khaas value hi wo jagah hai jahan chhota, saaf code sabse zyada tootta hai.

**Related problems.** `even-numbers-up-to` bhi har round apna variable 1 ke alaawa kisi aur tarah badalta hai, par wo 10 se bhaag dene ki jagah 2 jodta hai. `sum-until-zero` 0 aane tak numbers padhta hai, isliye loop kisi ginti ki jagah input ki ek value par rukta hai.

**Interview follow-up.** Sirf 0 wale digits kaise gino, taaki 86400 se 2 mile? Loop ke andar bhaag dene se pehle `n % 10` dekho, aur jab wo 0 ho tab gino. Phir poochho: `n` = 0 ke liye jawab kya hona chahiye, aur use phir se apna alag case kyun chahiye?

**Digit loop `n > 0` tak `n` ko 10 se bhaag deta hai aur rounds ginta hai; `n` ko 64 bits me padho, aur 0 ko loop se pehle uska apna jawab 1 do.**
