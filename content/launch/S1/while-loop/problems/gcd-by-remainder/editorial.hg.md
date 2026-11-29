## Samasya

**2 poore numbers `a` aur `b`, har ek 1 se 10^18 tak. Euclid ke loop se unka greatest common divisor chhapo: jab tak `b` 0 nahi, `(a, b)` ko `(b, a % b)` se badlo.**

```text
Input:  84 36
Output: 12
```

Greatest common divisor (gcd) wo sabse bada number hai jo dono ko divide kare. 84 by 36 ke floor par 12 side ki tiles bilkul fit hoti hain: ek side par 7 aur doosri par 3. Ye tareeka 2000 saal se zyaada purana hai, aur ye sabse achhe pehle `while` loops me se ek hai. Pehle se nahi bata sakte ki isse kitne rounds lagenge. Aur har round me 2 variables ek saath update karne hote hain, jo bug ki ek classic jagah hai.

## Samasya samjho

**Input.** Ek line par 2 numbers. Starter ne unhe pehle se 64-bit variables me padh liya hai.

- Kya `a`, `b` se chhota ho sakta hai? **Haan.** Hum dekhenge ki loop apne pehle round me ise khud theek kar deta hai.
- Kya dono barabar ho sakte hain? **Haan.** Tab jawab wahi number hai.
- Kitne bade? 10^18 tak, jiske liye `long long` / `long` chahiye. JavaScript me `BigInt` chahiye, kyunki Number sirf lagbhag 9 × 10^15 tak exact hai.

**Output.** Ek number, gcd.

**Process.** Jab tak `b` 0 nahi: `r = a % b` yaad rakho, phir `b` ko `a` me aur `r` ko `b` me daalo. Jab `b` 0 ho jaaye, `a` me jawab hai.

> **Note:** Ye kaam kyun karta hai? Jo number `a` aur `b` dono ko divide karta hai, wo `a % b` ko bhi divide karta hai, kyunki `a % b` matlab `a` me se `b` ki kuch copies minus. Isliye jodi `(b, a % b)` ke common divisors bilkul `(a, b)` jaise hain. Numbers chhote hote hain, par jawab kabhi nahi badalta.

## Hal tak pahuncho

Chalo loop haath se chalaate hain, jaise Hemant apna program kaagaz par test karta hai.

**Udaharan 1:** `84 36` → `12`

(84, 36) → (36, 12) → (12, 0). Jawab 12 hai.

Kyun ye example? Ye pehla sample hai. 2 rounds, chhote numbers, aur har step divide karke aasaani se check hota hai.

**Udaharan 2:** `12 36` → `12`

(12, 36) → (36, 12) → (12, 0).

Kyun ye example? Yahan `a` chhota hai. 12 % 36 12 hai, isliye pehla round bas 2 numbers ki jagah badal deta hai. Bade ko pehle rakhne ke liye koi `if` nahi chahiye.

**Udaharan 3:** `17 5` → `1`

(17, 5) → (5, 2) → (2, 1) → (1, 0).

Kyun ye example? Numbers me 1 ke alawa kuch common nahi. Loop phir bhi khatam hota hai, kyunki remainder hamesha `b` se chhota hota hai, isliye `b` tab tak ghat-ta rehta hai jab tak 0 na ho jaaye.

**Udaharan 4:** `1000000000000000000 1` → `1`

(10^18, 1) → (1, 0).

Kyun ye example? Euclid ko sirf 1 round chahiye. Dheeme subtraction wale tareeke ko yahan lagbhag 10^18 rounds chahiye, jisme kai saal lag jaate.

**Observations.**

- Har round `b` pakka chhota hota hai, kyunki `a % b < b`. Jo number ghat-ta rahe aur 0 ya usse upar rahe, use 0 tak pahunchna hi hai. Isliye loop hamesha khatam hota hai.
- Loop ke baad jawab `a` me hai. Tab tak `b` 0 hai.
- Sabse bure inputs Fibonacci numbers ke 2 padosi hain, jaise 679891637638612258 aur 420196140727489673. Unhe bhi sirf 85 rounds chahiye.

### Brute force

Sabse seedha tareeka: chhote number se 1 tak har candidate `d` try karo, aur pehle aise par ruko jo dono ko divide kare.

```text
READ a, b
d ← smaller of a and b
WHILE NOT (a % d == 0 AND b % d == 0):
    d ← d − 1
PRINT d
```

Ye pakka sahi hai, par gcd 1 wale 2 bade numbers ke liye isse lagbhag 10^18 rounds chahiye. Isliye humara checker Python ka `math.gcd` use karta hai, jo library ke andar Euclid hi hai.

### Optimal

```text
READ a, b
WHILE b ≠ 0:
    r ← a % b
    a ← b
    b ← r
PRINT a
```

Loop ke 3 hisse: start diya hua jodi hai, condition `b ≠ 0` hai, aur change 3 line ka update hai jo `b` ko chhota karta hai.

**Ek galat mod: subtraction wala tareeka.** Kuch kitaabein sikhaati hain "bade me se chhota ghatao jab tak dono barabar na ho jaayen". Ye sahi jawab deta hai, kyunki fark bhi common divisors bachaata hai. Par ye `b` ke steps me chalta hai. `1000000000000000000 1` ke liye ye lagbhag 10^18 baar 1 ghatata hai, isliye time khatam ho jaata hai. `%` wo saare subtractions ek hi operation me kar deta hai.

**Ek aur galat mod: update ka galat order.** `a = b;` aur phir `b = a % b;` likhna natural lagta hai. Par pehli line ke baad `a` me pehle se `b` hai, isliye doosri line `b % b` nikaalti hai, jo 0 hai. Loop 1 round ke baad ruk jaata hai aur doosra number chhapta hai: `84 36` 36 deta hai.

> **Note:** Jab 2 variables ko "ek saath" badalna ho, to jo value abhi bhi chahiye use pehle ek teesre variable me bacha lo. Yahan wo `r = a % b` hai, jo `a` overwrite hone se pehle likha jaata hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya `a` aur `b` `long long` (C, C++), `long` (Java) ya `BigInt` (JavaScript) hain?
- Kya condition `b != 0` hai?
- Kya tum `r = a % b` ko `a = b` se **pehle** nikaalte ho?
- Phir `a = b` aur `b = r`, isi order me?
- Kya loop ke baad tum `a` chhapte ho, `b` nahi?
- C me, kya tum `%lld` se chhapte ho?

[[code-tabs]]

JavaScript me `BigInt` zero `0n` likha jaata hai, isliye condition `b !== 0n` hai. Ise `toString()` se chhapo.

## Jaancho aur seekho

Chalo pehle sample `84 36` par code ka dry run karte hain.

[[visual:gcd-by-remainder-dry-run]]

| Round | a pehle | b pehle | r = a % b | a baad | b baad |
|---|---|---|---|---|---|
| 1 | 84 | 36 | 12 | 36 | 12 |
| 2 | 36 | 12 | 0 | 12 | 0 |
| check | 12 | 0 | – | – | ruko |

Round 2 ke baad `b` 0 hai, condition false hai, aur `12` chhapta hai.

**Time complexity (samay) kya hai?** O(log(min(a, b))). Har 2 rounds me bada number kam se kam aadha ho jaata hai, isliye rounds sirf digits ki ginti ke saath badhte hain. 10^18 ke liye ye 90 se kam rounds hain. Subtraction wala tareeka sabse bure case me O(max(a, b)) hai.

**Space complexity kya hai?** O(1): `a`, `b` aur `r`.

**Dilchasp observations.**

- Loop ko 2 numbers ka order theek karne ke liye kabhi `if` nahi chahiye. Pehla round unhe muft me sort kar deta hai.
- Kisi bhi number aur 1 ka gcd 1 hai, aur kisi number ka khud ke saath gcd wahi number hai. Dono achhe quick tests hain.

**Aam galtiyan.**

- Numbers ke liye `int`: 10^18 fit nahi hota, aur loop galat values par chalta hai.
- Remainder bachaane se pehle `a` overwrite kar dena.
- Loop ke baad `b` chhapna, jo hamesha 0 hai.
- Subtraction wala loop, jo bade fark par bahut dheema hai.

> **Note:** 2 ya zyaada variables ka koi bhi update likhne ke baad, chhote numbers ke saath 1 round haath se trace karo. Ek hi round order ka bug turant dikha deta hai.

**Related problems.** `collatz-steps` bhi aisa loop hai jo ek condition par rukta hai jise pehle se gina nahi ja sakta. `biggest-and-where` padhte hue ek "ab tak ka best" value rakhta hai, loop ke andar variables update karne ka ek aur pattern.

**Interview follow-up.** `a` aur `b` ka least common multiple (lcm) nikaalo. `lcm = a / gcd * b` use karo: pehle divide karo, taaki beech ki value chhoti rahe. Phir bhi, kam common wale 2 bade numbers ke liye lcm khud 10^18 se upar ho sakta hai aur 64 bits me fit nahi hota, isliye interviewer se seema ke baare me poochho.

**Pehle `a % b` bachao, jodi ko `(b, a % b)` par khiskaao, `b` 0 ho to ruko, aur `a` chhapo: 10^18 ke liye bhi bas kuch hi rounds.**
