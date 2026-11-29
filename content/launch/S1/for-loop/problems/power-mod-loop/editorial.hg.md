## Samasya

**Tumhe 2 poore numbers milte hain `a` (0 ≤ a ≤ 1000000000) aur `b` (0 ≤ b ≤ 1000000). a^b mod 1000000007 chhapo, ek `for` loop se jo `b` baar multiply kare. Aam niyam se, 0^0 = 1.**

```text
Input:  3 4
Output: 81
```

Power ek product hai jo dohraata hai: a^b = a × a × … × a, jisme `a` ki `b` copies hain. `for` loop ek step ko fixed baar dohraata hai, isliye ye yahan achha baithta hai. Naya idea yahan remainder hai. Asli power kisi bhi dibbe ke liye bahut badi hai, isliye hum har step ke baad sirf uska remainder rakhte hain.

## Samasya samjho

**Input.** Ek line me `a` aur `b`. Starter ne inhe pehle hi padh liya hai.

- Kya `b` 0 ho sakta hai? **Haan.** Tab loop bilkul nahi chalta, aur jawab 1 hai. Abhi tak koi multiplication nahi hua, aur 1 matlab "kuch multiply nahi hua".
- Kya `a` 0 ho sakta hai? **Haan.** Tab 1 se upar har `b` ke liye 0^b 0 hai. Par upar wale niyam se 0^0 phir bhi 1 hai.
- Asli power kitni badi hai? `a = 1000000000` aur `b = 1000000` par usme 9000000 digits hain. Koi `int` ya `long long` use nahi rakh sakta.

**Output.** Ek poora number: a^b ko 1000000007 se divide karne par remainder. Ye hamesha 0 aur 1000000006 ke beech hota hai.

**Process.** `result` ko 1 se shuru karo. `b` baar dohraao: `a` se multiply karo, phir remainder lo.

> **Note:** Jo niyam ise chalata hai: `(x × y) mod m` wahi hai jo `((x mod m) × y) mod m`. Isliye har step ke baad hum `result` ka bada hissa phenk sakte hain, aur aakhri remainder nahi badalta.

## Hal tak pahuncho

Chalo kuch powers haath se nikaalte hain.

**Udaharan 1:** `3 4` → `81`

Kyun ye example? Ye pehla sample hai, aur itna chhota hai ki kaagaz par check ho jaye. Loop 4 rounds chalta hai: `result` 1 → 3 → 9 → 27 → 81 jaata hai. Har value 1000000007 se neeche hai, isliye remainder kuch nahi badalta. Ye loop ka seedha roop dikhata hai.

**Udaharan 2:** `2 31` → `147483634`

Kyun ye example? Ye doosra sample hai, aur yahan remainder matter karta hai. Asli power 2147483648 hai. Ye 1000000007 se zyada hai, isliye hum 1000000007 do baar ghatate hain: 2147483648 − 2000000014 = 147483634. Ye sabse bade `int`, 2147483647, se bas aage hai, isliye ye yaad dilata hai ki kaunsa dibba lena hai.

**Udaharan 3:** `0 0` → `1`

Kyun ye example? Loop 0 rounds chalta hai, kyunki `i = 1; i <= 0` turant false hai. Isliye `result` apni shuru ki value 1 rakhta hai. Agar tum `result` 0 se shuru karoge, to yahan 0 chhapoge, aur baaki har input par bhi.

**Udaharan 4:** `1000000000 3` → `999999664`

Kyun ye example? Ye product ka size test karta hai. Round 1 ke baad `result` 1000000000 hai. Round 2 me remainder se pehle hum 1000000000 × 1000000000 = 10^18 nikaalte hain. Ye 64-bit `long long` me aata hai, jiski limit lagbhag 9.2 × 10^18 hai, par 32-bit `int` me nahi.

Yahan Udaharan 1 ka trace hai.

| i | result before | result × a | result after |
|---|---|---|---|
| 1 | 1 | 3 | 3 |
| 2 | 3 | 9 | 9 |
| 3 | 9 | 27 | 27 |
| 4 | 27 | 81 | 81 |

**Observations.**

- Product 1 se shuru hota hai, jaise sum 0 se shuru hota hai. 1 wo value hai jo product ko nahi badalti.
- Har step ke baad `result` 1000000007 se kam hai. Aur `a` zyada se zyada 1000000000 hai. Isliye `result × a` lagbhag 1.000000007 × 10^18 se kam hai. `long long` use aaraam se rakhta hai.
- Kyunki `a` kabhi 1000000000 se zyada nahi, wo pehle se 1000000007 se chhota hai. Agar koi problem bada `a` deta, to tum pehle `a` ko `a mod 1000000007` se badal dete.

### Brute force

Python kisi bhi size ke poore numbers rakh sakta hai. To sabse seedha tareeka: poori power a^b ek bahut bade number ki tarah nikaalo, phir ek baar uska remainder lo.

```text
READ a, b
big ← a ^ b        (the exact power, every digit)
PRINT big mod 1000000007
```

Chhote `b` ke liye ye achha check hai. Par `b = 1000000` par number me millions digits hote hain, isliye use banane me bahut time aur memory lagti hai. Aur C++, Java ya C me ye chalta hi nahi, kyunki unke dibbon ka size fixed hai.

### Optimal

```text
READ a, b
result ← 1
FOR i FROM 1 TO b:
    result ← (result × a) mod 1000000007
PRINT result
```

Loop bilkul `b` rounds chalta hai, isliye `a` bilkul `b` baar multiply hota hai. Har round ke baad remainder `result` ko chhota rakhta hai.

**Ek galat mod: remainder sirf end me.** Mann karta hai ki `b` baar multiply karo aur remainder ek baar, end me, lo. Python me ye bas dheema hai. C++ ya Java me `long long` bahut jaldi overflow ho jaata hai. `3 40` ke liye asli power lagbhag 1.2 × 10^19 hai, 64-bit limit se upar, isliye value ghoom jaati hai aur aakhri remainder galat aata hai.

**Ek aur galat mod: `result` 0 se shuru.** Tab har round 0 × a = 0 karta hai, aur program har input par 0 chhapta hai. `3 4` par ye 81 ki jagah 0 chhapta hai.

**Teesra galat mod: product ke liye `int`.** Agar `result` aur `a` `int` hain, to product `result × a` bhi `int` me nikalta hai. `1000000000 3` ke liye round 2 ko 10^18 chahiye, jo fit nahi hota, isliye `%` chalne se pehle hi value toot chuki hoti hai. Sirf `MOD` ko `long` banane se kuch nahi hota. Jo dibba `result` rakhta hai wo 64-bit hona chahiye.

> **Note:** `%` multiplication ke baad, usi round me aana chahiye: `result = result * a % MOD`. C++, Java, C aur JavaScript me `*` aur `%` ki priority barabar hai aur ye left se right chalte hain, isliye is line ka matlab `(result * a) % MOD` hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya `result` 1 se shuru hota hai?
- Kya `result` 64-bit dibba hai (`long long`, `long`, ya JavaScript me `BigInt`)?
- Kya loop bilkul `b` rounds chalta hai?
- Kya remainder har round me liya jaata hai, sirf end me nahi?
- Kya `0 0` 1 chhapta hai, aur `0 5` 0 chhapta hai?
- Kya `2 31` 147483634 chhapta hai?

[[code-tabs]]

JavaScript me normal `Number` poore numbers ko sirf lagbhag 9 × 10^15 tak exact rakhta hai. Yahan product 10^18 tak pahunch sakta hai, isliye JavaScript code `BigInt` use karta hai (number ke baad `n`).

## Jaancho aur seekho

Chalo pehle sample, `3 4`, par code ka dry run karte hain.

[[visual:power-mod-dry-run]]

| Step | i | result |
|---|---|---|
| start | – | 1 |
| round 1 | 1 | 3 |
| round 2 | 2 | 9 |
| round 4 | 4 | 81 |

4 rounds ke baad `result` 81 hai, aur 81 chhapa jaata hai.

**Time complexity (samay) kya hai?** O(b): har round me ek multiplication aur ek remainder. `b = 1000000` ke liye ye das lakh chhote steps hain, har language me tez.

**Space complexity kya hai?** O(1): bas `result`, `a`, `b` aur `i`. Brute force ko millions digits ke liye memory chahiye.

**Dilchasp observations.**

- 1000000007 ek prime number hai jo 10^9 ke paas hai. Bahut contests ise use karte hain, kyunki remainder `int` me aata hai aur 2 remainders ka product phir bhi `long long` me aata hai.
- `a = 1` par jawab hamesha 1 hai, aur `a = 0` par 0, jab tak `b = 0` na ho. Ye jaldi wale cases achhe tests hain.

**Aam galtiyan.**

- `result` ko 0 se shuru karna.
- Remainder sirf end me lena.
- `result` ke liye `int` lena, jisse `result × a` overflow hota hai.
- Loop ko `b − 1` ya `b + 1` baar chalana.
- Bhool jaana ki 0^0 1 hai.

> **Note:** Test karte waqt sabse bada `a` aur chhota `b` jaise 3 lo. 1000000000 ke baad ek round turant dikha deta hai ki tumhara product wala dibba kaafi chauda hai ya nahi.

**Related problems.** `count-sign-groups` bhi ek simple step `n` baar chalata hai, wahan ek decision, yahan ek multiplication. `alternating-sum-n` ek running total rakhta hai, jisme sign har round palatta hai.

**Interview follow-up.** Agar `b` 10^18 ho sakta to? 10^18 rounds ka loop bahut dheema hai. Fast power ka idea square karna hai: a^8 = ((a^2)^2)^2 ko 8 ki jagah sirf 3 multiplications chahiye. `b` ke binary digits use karke sirf lagbhag 60 rounds lagte hain. Ye bhi har multiplication ke baad remainder leta hai, bilkul yahan ki tarah.

**Product 1 se shuru karo, 64-bit dibbe me `b` baar multiply karo, aur har round ke andar remainder lo taaki number kabhi bahut bada na ho.**
