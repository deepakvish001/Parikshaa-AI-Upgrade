## Samasya

**Ek poora number `n` padho, 0 se 10^18 tak. Uska pehla digit plus aakhri digit chhapo. 1 digit wala number do baar ginta hai, isliye 7 se 14 milta hai.**

```text
Input:  58204
Output: 9
```

Number ke do sire do alag tareekon se milte hain. Aakhri digit ek step hai: `n % 10`. Pehle digit ke liye ek loop chahiye jo daayein se digits kaatta rahe jab tak sirf ek na bache. Yahan asli seekh us loop ka rukne ka point hai. Ek round der se ruke, aur pehla digit gaya.

## Samasya samjho

**Input.** Ek poora number `n`, ticket number. Starter ne use pehle se `n` naam ke 64-bit variable me padh liya hai.

- Kya `n` 0 ho sakta hai? **Haan.** Uska akela digit 0 hai, do baar gina: 0 + 0 = 0.
- Kya `n` me sirf 1 digit ho sakta hai? **Haan.** Tab wahi digit dono sire hai: 7 se 14.
- Kya `n` 10^18 ho sakta hai? **Haan.** Uska pehla digit 1 aur aakhri digit 0 hai.
- Kya `n` ek `int` me aata hai? **Nahi.** C aur C++ me `long long`, aur Java me `long` chahiye.

**Output.** Ek line me ek poora number, 0 se 18 tak.

**Process.** `n % 10` se aakhri digit lo. Phir jab tak `n` me 2 ya zyada digits hain, use baar-baar 10 se bhaag do. Jo bachta hai wo pehla digit hai. Jod chhapo.

> **Note:** Kisi number me 2 ya zyada digits tabhi hote hain jab wo 10 ya zyada ho. Isliye "jab tak `n` me kam se kam 2 digits hain" ko `while (n >= 10)` likhte hain. Ye loop `n` me pehla digit chhodta hai.

## Hal tak pahuncho

Chalo dono sire haath se dhoondte hain.

**Udaharan 1:** `58204` → `9`

Kyun ye example? Ye pehla sample hai. Aakhri digit 58204 % 10 = 4 hai. Phir 58204 5820, 582, 58 aur 5 banta hai. Ab `n` 10 se kam hai, isliye ruk jaate hain. Pehla digit 5 hai, aur 5 + 4 = 9.

**Udaharan 2:** `7` → `14`

Kyun ye example? Ye doosra sample hai aur khaas niyam bhi. Aakhri digit 7 % 10 = 7 hai. Loop ki condition `7 >= 10` false hai, isliye loop kabhi nahi chalta aur `n` ab bhi 7 hai. Pehla 7 plus aakhri 7 14 hai. "Do baar ginta hai" wala niyam code se apne aap nikal aata hai.

**Udaharan 3:** `90` → `9`

Kyun ye example? Aakhri digit 0 hai. 0 ek asli digit hai, aur use jodne se kuch nahi badalta: 9 + 0 = 9. Jo code zeros chhod de ya 0 ko "koi digit nahi" maane, wo yahan galat hoga.

**Udaharan 4:** `1000000000000000000` → `1`

Kyun ye example? Ye sabse bada input hai, 10^18. Loop 18 baar kaatta hai aur 1 chhodta hai. Aakhri digit 0 hai. Ye ye bhi dikhata hai ki `n` 64-bit kyun hona chahiye: `int` me padhne par value loop shuru hone se pehle hi toot jaati hai.

**Observations.**

- `last` loop se pehle lo. Loop `n` badal deta hai, aur uske baad aakhri digit chala jaata hai.
- Loop digits ki ginti se ek round kam chalta hai. 5 digit wale number ko 4 kaat chahiye.
- 1 digit wale `n` ko koi khaas case nahi chahiye. Loop 0 round chalta hai, aur dono sire `n` hain.
- Jawab zyada se zyada 9 + 9 = 18 hai, isliye chhota hai, par khud `n` ko 64 bits chahiye.

### Brute force

Number ko text me likho aur uske do siron ko dekho:

```text
READ n
s ← n written as text
PRINT (value of the first character of s) + (value of the last character of s)
```

Python me ye `s = str(n)` ke saath `int(s[0]) + int(s[-1])` hai. 7 ke liye pehla aur aakhri character ek hi hai, isliye ye bhi 14 deta hai. Hamara test tool ise main solution check karne ke liye use karta hai, par ise text tools chahiye. Neeche wala loop sirf `%` aur `/` use karta hai.

### Optimal

```text
READ n          (64-bit)
last ← n % 10
WHILE n >= 10:
    n ← n / 10
first ← n
PRINT first + last
```

Bas teen step hain: aakhri digit lo, ek digit bachne tak kaato, aur jodo.

**Ek galat mod: 0 tak jaane wala loop.** Lesson ka digit loop `while (n > 0)` chalta hai. Agar tum use yahan copy karo, to 58204 ke liye loop 5 par nahi rukta. Wo ek baar aur kaatta hai, 5 / 10 = 0, aur `n` 0 par khatam hota hai. Tab `first` 0 hai aur program 4 chhapta hai. Saare digits lene wala loop `n > 0` tak chalna chahiye, par pehla digit rakhne wala loop `n >= 10` par rukna chahiye.

**Ek aur galat mod: 1 digit wala number ek baar gina.** Kuch log sochte hain "1 digit wale number me ek hi digit hai, isliye jawab wahi digit hai" aur `if (n < 10) print n` likhte hain. Sample `7` ke liye wo 7 deta hai. Statement kehta hai ki digit do baar ginta hai. Khaas niyam padho, aur dhyaan do ki saada code use pehle se sambhal leta hai.

> **Note:** Jab tum digit loop badlo, to pehle sabse chhote inputs test karo. Yahan `n` = 0 aur `n` = 7 tay karte hain ki rukne ka point aur 1 digit wala niyam sahi hain ya nahi.

## Code likho

Submit se pehle ye check karo:

- Kya `n` ek `long long` (C, C++) ya `long` (Java) hai? C me, kya wo `%lld` se padha aur chhapa gaya hai?
- Kya `last` loop se pehle liya gaya hai?
- Kya loop ki condition `n >= 10` hai, `n > 0` nahi?
- Kya loop ke baad `first` ko `n` ki value milti hai?
- Kya `7` 14 chhapta hai aur `0` 0 chhapta hai?
- Kya jod ek baar, ek line me, chhapta hai?

[[code-tabs]]

JavaScript me `n` ek `BigInt` hai kyunki 10^18 `Number` ki sahi range ke bahar hai. Das ko `10n` likho.

## Jaancho aur seekho

Chalo code ko pehle sample, `58204`, par dry-run karte hain.

[[visual:first-last-dry-run]]

| Step | n | `n >= 10`? | last | first |
|---|---|---|---|---|
| shuru | 58204 | haan | 4 | - |
| kaat 1 | 5820 | haan | 4 | - |
| kaat 2 | 582 | haan | 4 | - |
| kaat 3 | 58 | haan | 4 | - |
| kaat 4 | 5 | nahi | 4 | 5 |

Loop 5 par rukta hai kyunki `5 >= 10` false hai. Program 5 + 4 = 9 chhapta hai. 5 digit wale number ke liye chaar kaat, bilkul jaisa observation ne kaha tha.

**Time complexity (samay) kya hai?** O(d), jahan `d` digits ki ginti hai: 10^18 ke liye bhi zyada se zyada 18 kaat.

**Space complexity kya hai?** O(1): bas `n`, `last` aur `first`.

**Dilchasp observations.**

- `n % 10` aur `n / 10` daayein se kaam karte hain. Daayaan sira 1 step leta hai; baayaan sira poora loop.
- `n >= 10` wala yahi loop aage ke kai sawaalon me pehla digit nikaalne ka tareeka hai, jaise pehle aur aakhri digit ki tulna karne ke liye.
- Beech ke zeros yahan kabhi maayne nahi rakhte. Sirf do sire rakhte hain.

**Aam galtiyan.**

- `n > 0` tak loop chalana, jisse `first` hamesha 0 hota hai.
- `last` loop ke baad lena, jab `n` pehle hi pehla digit ban chuka hai.
- 1 digit wale number ke liye `n + n` ki jagah `n` chhapna.
- `n` ko `int` me padhna, jisse bade ticket numbers galat jod dete hain.
- Do digits ko jodne ki jagah saath-saath chhapna (`54`).

> **Note:** Condition likhne se pehle likho ki har loop ko peeche kya chhodna chahiye. Jo loop 1 digit chhode wo `n >= 10` par rukta hai. Jo loop har digit use kare wo `n > 0` par rukta hai.

**Related problems.** `decimal-to-hex` number ke baayein sire tak alag tareeke se pahunchta hai, pehle uski sabse badi place value dhoond kar. `swap-first-last-digit` ko yahi do sire chahiye, aur phir naya number banane ke liye beech ka hissa bhi.

**Interview follow-up.** Iski jagah pehle do digits ka jod kaise chhapoge, taaki 58204 se 13 mile? Loop ko `n >= 100` par roko, aur phir 2 digit wale `n` ko `/ 10` aur `% 10` se todo. Agar `n` me sirf 1 digit ho to kya hona chahiye?

**Pehle `last = n % 10` lo, phir `n >= 10` tak bhaag do taaki `n` me pehla digit bache; tab 1 digit wala number apne aap do baar ginta hai.**
