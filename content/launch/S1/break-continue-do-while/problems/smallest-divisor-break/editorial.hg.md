## Samasya

**Mahima board par ek number `n` likhti hai (2 ≤ n ≤ 10^12). Uska 1 se bada sabse chhota divisor chhapo. `d = 2, 3, 4, …` try karo, pehle hit par `break` karo, aur jaise hi `d × d > n` ho, try karna band karo. Agar koi `d`, `n` ko divide nahi karta, to `n` prime hai aur jawab khud `n` hai.**

```text
Input:  143
Output: 11
```

Ye chapter ka pehla problem hai, aur ye `break` ka asli kaam dikhata hai: jo chahiye wo milte hi search rok do. Saath me isme us case ka plan bhi chahiye jab search ko kuch na mile.

## Samasya samjho

**Input.** Ek poora number `n`. Starter ne ise pehle hi ek 64-bit box me padh liya hai (C aur C++ me `long long`, Java me `long`).

- Kya `n` even ho sakta hai? **Haan.** Tab jawab turant 2 hai, kyunki 2 hi 1 se bada sabse chhota number hai.
- Kya `n` prime ho sakta hai, jaise 97? **Haan.** Tab 2 se 96 tak koi use divide nahi karta, aur jawab 97 hai.
- Kya `n` perfect square ho sakta hai, jaise 49? **Haan.** Uska sabse chhota divisor 7 hai, aur 7 × 7 theek 49 hai. Ye case yaad rakhna.
- Kya `n` bahut bada ho sakta hai? Ye 10^12 tak jaata hai. Ye 32-bit `int` me nahi aata, jiski sabse badi value lagbhag 2.1 × 10^9 hai.

**Output.** Ek number: 1 se bada sabse chhota `d` jiske liye `n % d == 0`.

> **Note:** Jawab hamesha hota hai, kyunki `n` khud ko divide karta hai. Isliye output kabhi khaali nahi hota aur kabhi 0 nahi hota. Jo program prime par kuch nahi chhapta, usme ek branch chhooti hai, jawab nahi.

## Hal tak pahuncho

Pehla idea seedha hai. `d = 2` try karo, phir 3, phir 4, aur aage. Jo pehla `d`, `n` ko divide kare wahi sabse chhota hai, kyunki hum badhte order me try kar rahe hain. Jaise hi wo dikhe, hum `break` karte hain: bade numbers try karne se chhota jawab nahi milega.

Dikkat prime wale case me hai. 10^12 ke paas ke prime par seedha loop `n` tak chalta hai. Ye lagbhag 10^12 rounds hain, jo bahut dheema hai.

Ilaaj jodiyon ki ek baat hai. Agar `n` prime nahi hai, to hum `n = a × b` likh sakte hain jahan `2 ≤ a ≤ b`. Tab `a × a ≤ a × b = n`. Yaani jo number prime nahi, uska hamesha ek divisor `a` hota hai jiske liye `a × a ≤ n`. Ulta socho: agar `d × d ≤ n` wala koi `d`, `n` ko divide nahi karta, to `n` prime hai. Hum search `d × d > n` par rok kar `n` jawab de sakte hain.

**Udaharan 1:** `143` → `11`

Kyun ye example? Ye pehla sample hai. 2 se 10 tak koi number 143 ko divide nahi karta, to loop chalta rehta hai. `d = 11` par 143 % 11 = 0, kyunki 11 × 13 = 143. Hum `break` karke 11 chhapte hain. Loop ne 10 rounds kiye, 142 nahi.

**Udaharan 2:** `1000003` → `1000003`

Kyun ye example? Ye doosra sample hai, aur ye prime hai. Loop `d` ko 2 se 1000 tak try karta hai, kyunki 1001 × 1001 = 1002001, jo 1000003 se zyada hai. Koi `d` divide nahi karta, to koi `break` nahi hota. Jawab apni pehli value `n` par hi rehta hai, aur hum 1000003 chhapte hain.

**Udaharan 3:** `49` → `7`

Kyun ye example? 49 ek prime ka square hai. Loop ko `d = 7` try karna hi hoga, jahan 7 × 7 = 49 bilkul `n` ke barabar hai. Agar aap `d * d < n` likhte ho, to loop 6 par ruk jaata hai, kuch nahi milta, aur 49 chhapta hai. Ye galat hai.

**Udaharan 4:** `2` → `2`

Kyun ye example? Sabse chhota input. `d = 2` par 2 × 2 = 4 pehle se hi 2 se zyada hai, to loop ki body kabhi nahi chalti. Jawab `n` par hi rehta hai, yaani 2. Ye sahi hai: 2 prime hai.

| n | Rounds | Pehla hit | Chhapa |
|---|---|---|---|
| 143 | 10 | 11 | 11 |
| 1000003 | 999 | koi nahi | 1000003 |
| 49 | 6 | 7 | 7 |
| 2 | 0 | koi nahi | 2 |

**Observations.**

- Pehla hit hamesha prime hota hai. Agar wo prime na hota, to uska koi chhota divisor bhi `n` ko divide karta, aur loop pehle wahin ruk jaata.
- Even `n` par loop 1 round me khatam ho jaata hai. Lambe runs sirf primes par hote hain, aur 999966000289 jaise numbers par jinka sabse chhota divisor bada hai.
- Loop zyada se zyada lagbhag `√n` rounds chalta hai: 10^12 ke liye 10^6.

### Brute force

2 se `n` tak har `d` try karo, aur pehle hit par `break` karo.

```text
READ n
d ← 2
WHILE d ≤ n:
    IF n MOD d = 0 THEN BREAK
    d ← d + 1
PRINT d
```

Isme koi special case nahi chahiye: prime par loop `d = n` tak pahunchta hai, jo `n` ko divide karta hai, aur wahin rukta hai. Chhote `n` ke liye ye achha check hai. Par 10^12 ke paas ke prime par ye lagbhag 10^12 rounds chalta hai, aur judge ise 1 second ke baad rok deta hai.

### Optimal

```text
READ n
answer ← n
d ← 2
WHILE d × d ≤ n:
    IF n MOD d = 0 THEN
        answer ← d
        BREAK
    d ← d + 1
PRINT answer
```

Loop se pehle `answer ← n` **fallback** hai. Agar loop bina `break` ke khatam ho, to yahi chhapta hai. Hit hone par `d` iski jagah le leta hai. Is tarah loop ke dono raaste ek hi print line par pahunchte hain.

**Ek galat mod: loop ke andar print karna.** `break` ke paas `print d` likhne ka aur loop ke baad kuch na likhne ka mann karta hai. 143 par ye chal jaata hai. 1000003 par `if` kabhi true nahi hota, to program kuch bhi nahi chhapta. Loop ke do exit hain, aur dono ko jawab chahiye.

**Ek aur galat mod: `d` ke liye `int`.** Agar `d` ek `int` hai, to `d * d` bhi `int` me hi nikalta hai. `d = 46341` par product `int` ki limit ke paar jaata hai aur ghoom kar negative ban jaata hai. Negative number hamesha `≤ n` hota hai, to bade prime par loop kabhi nahi rukta. `d` ko `long long` banao (Java me `long`).

> **Note:** `break` sirf loop se bahar nikalta hai. Loop ke theek baad wali line aage chalti hai, isliye print wahan ek baar rakho, aur dono exits ko wahan pahunchne do.

## Code likho

Submit karne se pehle ye check karo:

- Kya `n` 64-bit box me padha gaya hai, aur `d` bhi 64-bit hai?
- Kya `d` 2 se shuru hota hai, 1 se nahi? (1 sabko divide karta hai, to hamesha 1 chhapega.)
- Kya condition `d * d <= n` hai, `<=` ke saath, taaki 49 par 7 aaye?
- Kya loop se pehle `answer` ko `n` set kiya hai?
- Kya `answer = d` ke theek baad `break` hai, taaki koi bada divisor uski jagah na le?
- Kya `143` par 11 chhapta hai, aur `1000003` par 1000003?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample `143` par code ka dry run karte hain.

[[visual:smallest-divisor-dry-run]]

| d | d × d | 143 % d | Kya hota hai |
|---|---|---|---|
| 2 | 4 | 1 | aage chalo |
| 3 | 9 | 2 | aage chalo |
| 5 | 25 | 3 | aage chalo |
| 7 | 49 | 3 | aage chalo |
| 11 | 121 | 0 | `answer = 11`, `break` |

4, 6, 8, 9 aur 10 wali rows chhod di hain; unme se bhi koi 143 ko divide nahi karta. `break` ke baad program 11 chhapta hai.

**Time complexity (samay) kya hai?** Sabse bure case me O(√n), jab `n` prime ho ya uska sabse chhota divisor `√n` ke paas ho: 10^12 ke liye lagbhag 10^6 rounds. Zyada tar numbers par `break` bahut pehle aa jaata hai. Brute force prime par O(n) hai.

**Space complexity kya hai?** O(1): bas `n`, `d` aur `answer`.

> **Note:** Python me bhi `break` aur `while` isi tarah kaam karte hain. Python code `while d * d <= n` use karta hai kyunki `for i in range(...)` ko shuru hone se pehle apna end chahiye.

**Aam galtiyan.**

- Fallback nahi: sirf loop ke andar print karna, to prime par kuch nahi chhapta (ya 0).
- `d × d` wale stop ke bina `n` tak loop: sahi, par bade primes ke liye bahut dheema.
- `int` `d`, jisse `d * d` overflow hota hai aur loop kabhi khatam nahi hota.
- `d * d < n` likhna, to 49 jaise prime ke squares khud ko chhapte hain.
- `d = 1` se shuru karna, jo hamesha 1 chhapta hai.

**Related problems.** `prime-check-flag` isi loop se haan/na wala sawaal poochta hai: jahan yahan `answer` hai, wahan wo flag use karta hai. `skip-negative-sum` `break` ka saathi hai: wo `continue` se kuch values chhod kar aage badhta hai.

**Interview follow-up.** `n` ke saare prime factors kaise chhapoge, jaise 12 ke liye 2 2 3? Sabse chhota divisor `d` dhoondo, use chhapo, `n` ko `d` se divide karo, aur jab tak `n` 1 na ho jaaye, dohraate raho. Har nayi search pichhle `d` se shuru ho sakti hai, kyunki chhote numbers ab divide nahi kar sakte.

**64-bit `d` ke saath `d = 2, 3, 4, …` ko tab tak dhoondo jab tak `d * d <= n`, pehle hit par `break` karo, aur prime ke liye fallback `answer = n` rakho.**
