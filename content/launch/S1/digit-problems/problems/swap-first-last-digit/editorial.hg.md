## Samasya

**Ek poora number `n` padho, 1 se 2 × 10^9 tak. Uska pehla digit aur aakhri digit badlo aur naya number chhapo. Aage ka 0 gaayab ho jaata hai, isliye 120 21 ban jaata hai.**

```text
Input:  4527
Output: 7524
```

Ye samasya lesson ki teen cheezein jodti hai. Ek digit loop digits ginta hai. Ginti pehle digit ki place value batati hai. Phir `/`, `%` aur place values number ko teen hisson me kaatte hain aur naye order me wapas jodte hain. Iske upar, naya number `int` ke liye bahut bada ho sakta hai.

## Samasya samjho

**Input.** Ek poora number `n`, bill number. Starter ne use pehle se `n` naam ke 64-bit variable me padh liya hai.

- Kya `n` me sirf 1 digit ho sakta hai? **Haan.** Tab pehla aur aakhri digit ek hi digit hai, aur `n` waisa hi rehta hai.
- Kya `n` ka aakhri digit 0 ho sakta hai? **Haan.** Badalne ke baad 0 aage aa jaata hai, aur number apne aage ke zeros chhod deta hai: 120 se 21.
- Kya `n` ek `int` me aata hai? **Haan**, kyunki 2 × 10^9 2147483647 se kam hai.
- Kya jawab ek `int` me aata hai? **Nahi.** 1000000009 9000000001 ban jaata hai. Kaam `long long` (C, C++) ya `long` (Java) me rakho.

**Output.** Ek line me ek poora number, bina aage ke zeros ke.

**Process.** `n` ko pehle digit, beech ke hisse aur aakhri digit me todo. Aakhri digit ko pehle ki place par rakho, beech ka hissa wahin rehne do, aur pehle digit ko ikaai ki jagah rakho.

> **Note:** Agar `n` me `k` digits hain, to uska pehla digit place `p = 10^(k-1)` par baitha hai. 4527 ke liye `k` 4 hai aur `p` 1000 hai. Tab `n / p` pehla digit hai aur `n % p` uske baad ka sab kuch.

## Hal tak pahuncho

Chalo kuch numbers haath se todte hain.

**Udaharan 1:** `4527` → `7524`

Kyun ye example? Ye pehla sample hai. `k` = 4, isliye `p` = 1000. Pehla digit 4527 / 1000 = 4 hai. Aakhri digit 4527 % 10 = 7 hai. Beech ka hissa (4527 % 1000) / 10 = 527 / 10 = 52 hai. Naya number 7 × 1000 + 52 × 10 + 4 = 7524 hai.

**Udaharan 2:** `120` → `21`

Kyun ye example? Ye doosra sample hai, aakhir me 0 ke saath. `p` = 100, pehla digit 1, aakhri 0 aur beech ka 2 hai. Formula 0 × 100 + 2 × 10 + 1 = 21 deta hai. Aage ka zero apne aap gaayab hota hai, kyunki hum number banate hain, text nahi.

**Udaharan 3:** `7` → `7`

Kyun ye example? Ye 1 digit wala case hai. Yahan `k` = 1 aur `p` = 1. Tab `first` aur `last` dono 7 hain, beech ka 0 hai, aur formula 7 + 7 = 14 deta hai. Ye galat hai, isliye 1 digit wale `n` ko apna alag case chahiye.

**Udaharan 4:** `1000000009` → `9000000001`

Kyun ye example? Ye overflow wala case hai. `n` `int` me aata hai, par 9 × 10^9 nahi aata. 32 bits me jawab ghoom kar galat number ban jaata hai. Ye wahi jaal hai jo lesson me 1000000009 ko ulatne me tha.

**Observations.**

- Hamein digits par do pass chahiye: ek ginne ke liye, aur phir kaatna. Ginti wala loop copy par chalna chahiye, warna `n` kho jaata hai.
- Beech ka hissa apne digits aur apni place rakhta hai: use phir se 10 se guna kiya jaata hai, isliye wo wapas wahin pahunchta hai jahan tha.
- Naya aakhri digit hamesha purana pehla digit hai, jo kabhi 0 nahi hota. Isliye jawab kabhi 0 nahi aur kabhi khaali nahi.
- 2 digit wale `n` ka beech ka hissa 0 hai, aur formula phir bhi chalta hai: 21 se 1 × 10 + 0 + 2 = 12.

### Brute force

Number ko text maano aur do characters badlo:

```text
READ n
s ← n written as text
IF s has 1 character: PRINT s
ELSE: PRINT (last char + middle chars + first char) as a number
```

Text ko wapas number ki tarah padhne se aage ka 0 hat jaata hai, isliye 120 se 21 milta hai. Hamara test tool ise main solution check karne ke liye use karta hai. Par ise wo text tools chahiye jo humne abhi nahi dekhe, isliye asli solution sirf hisaab use karta hai.

### Optimal

```text
READ n                  (64-bit)
k ← 0, t ← n
WHILE t > 0:
    k ← k + 1
    t ← t / 10
p ← 1
FOR i FROM 1 TO k - 1:
    p ← p * 10
IF k == 1:
    ans ← n
ELSE:
    first ← n / p
    last ← n % 10
    middle ← (n % p) / 10
    ans ← last * p + middle * 10 + first
PRINT ans
```

`for` loop `k - 1` baar chalta hai, isliye `p` 10^(k-1) par khatam hota hai. 4527 ke liye wo 3 baar chalta hai: 10, 100, 1000.

**Ek galat mod: place ek kadam zyada door.** Agar `for` loop `k` baar chale, to `p` 10^k ban jaata hai. 4527 ke liye wo 10000 hai. Tab `first = 4527 / 10000 = 0`, beech ka hissa aakhri digit ke bina poora number hai, aur program 74520 chhapta hai. "Digits se ek kam" ginna yahan ki classic off-by-one galti hai.

**Ek aur galat mod: `int` jawab.** Sab kuch chhota dikhta hai: `n` aata hai, `p` aata hai, har digit aata hai. Par `last * p` 9 × 10^9 ho sakta hai. Java me `int` chupchaap ghoom jaata hai aur galat number chhapta hai. C aur C++ me nateeja defined bhi nahi hai. Formula ka har variable 64-bit hona chahiye.

> **Note:** Kisi formula par bharosa karne se pehle use sabse chhote cases par aazmao. Yahan 1 digit aur 2 digit wala `n` dikhata hai ki `p` aur beech ka hissa sahi hain ya nahi.

## Code likho

Submit se pehle ye check karo:

- Kya `n`, `p` aur jawab `long long` (C, C++) ya `long` (Java) hain?
- Kya digit ginti wala loop copy `t` par chalta hai, `n` par nahi?
- Kya `for` loop `k - 1` baar chalta hai, taaki `p` = 10^(k-1) ho?
- Kya beech ka hissa `(n % p) / 10` hai?
- Kya 1 digit wala `n` khud ko chhapta hai?
- Kya `120` 21 chhapta hai, 021 nahi?

[[code-tabs]]

JavaScript me jawab 10^10 se kam hai, 2^53 se bahut neeche, isliye `Number` bilkul sahi hai. Integer division ke liye `Math.floor` use karo.

## Jaancho aur seekho

Chalo code ko pehle sample, `4527`, par dry-run karte hain.

[[visual:swap-ends-dry-run]]

| Step | k | p | first | middle | last | ans |
|---|---|---|---|---|---|---|
| ginti | 4 | 1 | - | - | - | - |
| place | 4 | 1000 | - | - | - | - |
| todna | 4 | 1000 | 4 | 52 | 7 | - |
| jodna | 4 | 1000 | 4 | 52 | 7 | 7524 |

Ginti wale loop ne 4527, 452, 45, 4 dekhe aur 0 par ruka, isliye `k` = 4. `for` loop ne `p` = 1000 banaya. Program 7524 chhapta hai.

**Time complexity (samay) kya hai?** O(d), jahan `d` digits ki ginti hai: ek loop ginne ke liye, ek `p` banane ke liye, har ek zyada se zyada 10 round.

**Space complexity kya hai?** O(1): kuch variables.

**Dilchasp observations.**

- Do baar badalne par number wapas mil jaata hai, sivaay tab jab aakhri digit 0 tha. 120 se 21 milta hai, aur 21 se 12, 120 nahi. Khoya hua zero wapas nahi aa sakta.
- Agar pehla aur aakhri digit barabar hon, jaise 909 me, to number nahi badalta.
- Hisse `n / p`, `(n % p) / 10` aur `n % 10` kisi bhi number ko pehle, beech aur aakhri me kaatne dete hain. Kai digit sawaal aise hi shuru hote hain.

**Aam galtiyan.**

- `p` ko 10^(k-1) ki jagah 10^k banana.
- Digits khud `n` par ginna, jisse baad me `n` 0 ho jaata hai.
- 1 digit wala case bhoolna, jisse 7 14 chhapta hai.
- Jawab `int` me rakhna, jisse 1000000009 toot jaata hai.
- Digits ek ek karke chhapna, jisse 120 `021` dikhta hai.

> **Note:** Jab sawaal kahe ki jawab "2^31 − 1 se aage ja sakta hai", to wo input dhoondo jo use sabse bada banaye aur use test karo. Yahan wo 9 par khatam hone wala 10 digit ka `n` hai.

**Related problems.** `first-plus-last-digit` yahi do sire leta hai, par sirf unhe jodta hai. `strong-number-check` bhi copy par digit loop chalata hai aur phir nateeje ki tulna asli `n` se karta hai.

**Interview follow-up.** Iski jagah doosra digit aur aakhri se doosra digit kaise badloge? Tumhe place `p / 10` aur digits `(n / (p / 10)) % 10` aur `(n / 10) % 10` chahiye. Phir poochho: jab `n` me 4 se kam digits hon tab kya hona chahiye?

**Digits gino, `p = 10^(k-1)` banao, `n` ko `n / p`, `(n % p) / 10` aur `n % 10` me kaato, aur `last * p + middle * 10 + first` 64 bits me banao; 1 digit wala `n` jaisa hai waisa rehta hai.**
