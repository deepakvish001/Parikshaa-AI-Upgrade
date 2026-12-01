## Samasya

**Lalremruata ko purane gate code `n` (1 ≤ n ≤ 10^9) se bada sabse chhota prime number chahiye. `m = n + 1, n + 2, ...` try karo, har `m` ko flag aur uske pehle divisor par `break` se test karo, aur pehle prime par search rok do.**

```text
Input:  24
Output: 29
```

Ye ek stretch problem hai. Lesson me aapne check kiya tha ki 1 number prime hai ya nahi: ek flag, `d` par ek loop, aur ek `break`. Ab wo poora check ek bade search loop ki body hai, jo khud bhi `break` se khatam hota hai. To yahan 2 loops aur 2 breaks hain, aur asli hunar unhe alag rakhna hai. Loop ke andar loop ka poora chapter agla hai; yahan hume sirf yahi ek shape chahiye.

## Samasya samjho

**Input.** Ek poora number `n`, pehle se ek 64-bit box me padha hua.

- Kya `n` khud prime ho sakta hai? **Haan.** Tab wo ginti me nahi aata: jawab bada hona chahiye. 13 ka jawab 17 hai.
- Kya `n` 1 ho sakta hai? **Haan.** Jawab 2 hai. Dhyan do ki 1 prime nahi hai, par hamari search `n + 1 = 2` se shuru hoti hai, to 1 kabhi test hi nahi hota.
- Jawab kitna door ho sakta hai? 10^9 tak ke `n` ke liye sabse lambi walk 282 steps ki hai, 436273009 se 436273291 tak. Aam taur par ye bahut chhoti hoti hai: 10^9 ke paas lagbhag 21 me se 1 number prime hota hai.
- Jawab kitna bada ho sakta hai? `n = 10^9` ke liye ye 1000000007 hai.

**Output.** Ek number: naya code.

> **Note:** "`n` se bada" ka matlab `m > n` hai. To search `n + 1` se shuru hoti hai, `n` se nahi. Statement me compare wala shabd do baar padho.

## Hal tak pahuncho

Kaam ko 2 hisson me baanto. **Hissa 1** jawab deta hai "kya ye ek `m` prime hai?". **Hissa 2** `m` ko upar badhata hai aur har baar hisse 1 se poochhta hai.

Hisse 1 ke liye hum `d = 2, 3, 4, ...` tab tak try karte hain jab tak `d × d ≤ m`. Agar `m` ka koi divisor uske square root se bada hai, to uska ek partner divisor square root se chhota bhi hai, to wo hume pehle hi mil chuka hota. Agar koi `d`, `m` ko divide nahi karta, to `m` prime hai.

**Udaharan 1:** `24` → `29`

Kyun ye example? Ye pehla sample hai. Walk me 4 composites aate hain: 25, 26, 27, 28. 25 ko dekho: `d = 2, 3, 4` use divide nahi karte, aur `d = 5` karta hai, `5 × 5 = 25` ke saath. Agar loop `d × d < m` use karta, to wo 5 se pehle ruk jaata aur 25 ko prime keh deta.

**Udaharan 2:** `13` → `17`

Kyun ye example? Ye doosra sample hai, aur `n` prime hai. Jo search `m = n` se shuru ho, wo 13 chhapti hai, jo purane code se bada nahi hai.

**Udaharan 3:** `1` → `2`

Kyun ye example? Sabse chhota input. `m = 2` ke liye andar wala loop bilkul nahi chalta, kyunki `2 × 2 = 4 > 2`. Flag true rehta hai, aur 2 prime hai. Ye sahi hai, aur isme koi special case nahi chahiye.

**Udaharan 4:** `360` → `367`

Kyun ye example? Walk hai 361, 362, ..., 367: pehle 6 composites. Agar flag sirf ek baar, bahar wale loop se pehle, true set ho, to 361 use false kar deta hai, aur wo phir kabhi true nahi hota. Program hamesha chalta rehta hai.

| n | Try kiye numbers | Har composite ka pehla divisor | Jawab |
|---|---|---|---|
| 24 | 25, 26, 27, 28, 29 | 5, 2, 3, 2 | 29 |
| 13 | 14, 15, 16, 17 | 2, 3, 2 | 17 |
| 1 | 2 | koi nahi | 2 |
| 360 | 361 se 367 | 19, 2, 3, 2, 5, 2 | 367 |

**Observations.**

- Zyada tar composite numbers ka ek chhota sa divisor hota hai. Even numbers `d = 2` par ruk jaate hain, bahut se baaki 3 ya 5 par. To andar wala loop aam taur par chhota hota hai, aur poora √m sirf aakhri prime ke liye chalta hai.
- 2 breaks alag kaam karte hain. Andar wala kehta hai "ye `m` prime nahi, iska test band karo". Bahar wala kehta hai "ye `m` prime hai, search band karo".
- Flag sirf abhi wale `m` ke baare me hona chahiye. Isliye wo har naye `m` ki shuruaat me set hota hai.

### Brute force

`m` ko `n + 1` se upar badhao. Har `m` ke liye 2 se `m` ke poore square root tak har `d` check karo, bina jaldi ruke, aur dekho ki koi `m` ko divide karta hai ya nahi.

```text
READ n
m ← n + 1
WHILE some d from 2 to isqrt(m) divides m:
    m ← m + 1
PRINT m
```

Ye definition hai, seedhe likhi hui. Hamara Python brute check ise `any(...)` se karta hai, to isme galat karne ke liye na flag hai na `break`. Par har composite `m` ke liye ye phir bhi kai `d` dekh sakta hai, aur C ya Java me wo "koi `d` divide karta hai" wala hissa aapko loop se hi likhna padega, jo hume wapas flag par le aata hai.

### Optimal

```text
READ n
m ← n + 1
LOOP FOREVER:
    isPrime ← true                  (reset for this m)
    FOR d FROM 2 WHILE d × d ≤ m:
        IF m MOD d = 0 THEN
            isPrime ← false
            BREAK                   (leaves only the d loop)
    IF isPrime THEN BREAK           (leaves the m loop)
    m ← m + 1
PRINT m
```

2 `BREAK` lines dhyan se padho. Pehli `d` loop ke andar hai, to wo sirf `d` loop chhodti hai. Program phir line `IF isPrime` par chalta hai, ab bhi `m` loop ke andar. Doosri `m` loop me hai, to wo search khatam karti hai.

**Ek galat mod: dono loops ke liye ek break.** Beginner ummeed kar sakta hai ki andar wala `break` poori search khatam kar dega. Aisa nahi hota. Isiliye flag chahiye: wo andar wale loop ka result bahar wale loop tak le jaata hai.

**Ek aur galat mod: flag bahar wale loop ke upar.** Agar `isPrime = true` ek hi baar, `LOOP FOREVER` ke upar, likha hai, to pehla composite use false kar deta hai, aur koi line use wapas set nahi karti. Har agla `m` "prime nahi" lagta hai, loop kabhi khatam nahi hota, aur judge Time Limit Exceeded kehta hai.

> **Note:** Jo flag ek try ka hai, wo us try ki shuruaat me set hona chahiye. Poochho: "ye flag poore program ke baare me hai, ya is ek `m` ke baare me?" Yahan wo is ek `m` ke baare me hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya `m`, `n + 1` se shuru hota hai?
- Kya `isPrime = true` bahar wale loop ke andar, uski pehli line hai?
- Kya `d` loop 2 se shuru hota hai aur `d * d <= m` use karta hai, `<=` ke saath?
- Divisor milne par kya aap flag false karte ho **aur** `break` bhi?
- `d` loop ke baad, kya true flag bahar wale loop se `break` karta hai?
- Kya `24`, `13` aur `1` par 29, 17 aur 2 chhapta hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample `24` par code ka dry run karte hain.

[[visual:next-prime-dry-run]]

| m | Try kiye d | Pehla divisor | isPrime | Kya hota hai |
|---|---|---|---|---|
| 25 | 2, 3, 4, 5 | 5 | false | m banta hai 26 |
| 26 | 2 | 2 | false | m banta hai 27 |
| 27 | 2, 3 | 3 | false | m banta hai 28 |
| 28 | 2 | 2 | false | m banta hai 29 |
| 29 | 2, 3, 4, 5 | koi nahi | true | bahar ka break |

Program 29 chhapta hai.

**Time complexity (samay) kya hai?** Agar walk me `g` steps hain, to ye zyada se zyada O(g × √m) hai. Asal me zyada tar composites kuch hi `d` ke baad ruk jaate hain, to kharcha lagbhag 1 poore prime test jitna hai: 10^9 ke paas `d` ki lagbhag 31623 tries. Ye bahut tez hai.

**Space complexity kya hai?** O(1): bas `n`, `m`, `d` aur flag.

**Dilchasp observations.**

- 999002449, 31607 × 31607 hai. `d * d < m` ke saath loop `d = 31606` par ruk jaata hai aur ise prime keh deta hai. Primes ke squares hi wo numbers hain jinhe `<` wali galti galat batati hai.
- Primes ke beech ke gaps dheere badhte hain. 10^9 se neeche sabse bada gap 282 hai, to sabse bure case me bhi bahar wala loop chhota hai.

**Aam galtiyan.**

- Flag ek baar, bahar wale loop ke upar, set karna, to search kabhi khatam nahi hoti.
- `m = n` se shuru karna, to prime `n` wapas chhap jaata hai.
- `d * d < m` likhna, to 25, 49, 121 prime lagte hain.
- Ye sochna ki andar wala `break` search bhi khatam karta hai.
- `d` ko 1 se shuru karna, jo har number ko divide karta hai, to kuch bhi prime nahi lagta.

> **Note:** Har hissa alag se test karo. Pehle check karo ki aapka prime test 2, 9, 25, 29 aur 97 ke liye sahi bolta hai. Phir uske chaaron taraf search loop lagao.

**Related problems.** `prime-check-flag` is problem ka hissa 1 akele hai. `first-equal-neighbours` ek aasaan search hai jisme 1 loop aur 1 `break` hai. `goldbach-smallest-pair` apni search ke har round me yahi prime test 2 baar use karta hai.

**Interview follow-up.** Iski jagah `n` se chhota sabse bada prime kaise dhoondhoge? `m` ko `n − 1` se neeche le jao, wahi reset hone wale flag aur wahi 2 breaks ke saath, aur agar `m` 1 tak pahunche to ruk jao. Socho ki jab `n` 2 ya usse kam ho tab kya chhapna hai.

**Har `m` ke liye flag reset karo, andar wale `break` ko sirf divisor loop khatam karne do, aur pehle aise `m > n` par bahar wale loop se `break` karo jiska flag true rahe.**
