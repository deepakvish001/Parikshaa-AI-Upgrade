## Samasya

**1 se `n` tak har teeth count ka ek gear hai (1 ≤ n ≤ 2000). Wo pairs `i < j` gino jinke teeth counts ka gcd 1 hai. Har pair 2 nested loops se try karo, aur har gcd unke andar Euclid loop se nikalo.**

```text
Input:  5
Output: 9
```

Ye problem 3 loops ek doosre ke andar rakhti hai. Bahar wala loop pehla gear `i` chunta hai. Beech wala loop doosra gear `j` chunta hai. Sabse andar Euclid loop hai, jo `gcd(i, j)` nikalta hai. Asli seekh variables ke baare me hai: gcd loop apne numbers badalta hai, to use copies par kaam karna chahiye.

## Samasya samjho

**Input.** Ek poora number `n`, aapke liye pehle se padha hua.

2 numbers ka gcd 1 tab hai jab 1 se bada koi number dono ko divide na kare. Aise numbers ko coprime kehte hain.

- 4 aur 9: 4 ke divisors 1, 2, 4 hain aur 9 ke 1, 3, 9. Sirf 1 common hai, to gcd 1 hai.
- 4 aur 6: 2 dono ko divide karta hai, to gcd 2 hai. Ye pair nahi ginta.
- 1 aur koi bhi: gcd hamesha 1 hai, to gear 1 har doosre gear ke saath barabar ghista hai.

Kaunse pairs ginte hain? 2 **alag** gears ke pairs, har pair ek baar. To `(2, 3)` ginta hai, `(3, 2)` wahi pair hai, aur `(3, 3)` pair hi nahi.

**Output.** Ek number: ginti. `n = 1` ke liye koi pair nahi, to wo 0 hai.

> **Note:** "Har pair ek baar" bilkul lesson wala triangle hai: `j`, `i + 1` se shuru hota hai. `j = 1` se shuru karne par har pair 2 baar aata hai aur `(i, i)` pairs bhi jud jaate hain.

## Hal tak pahuncho

Pehle pair loops. `n = 4` ke liye `i = 1` se `j = 2, 3, 4`; `i = 2` se `j = 3, 4`; `i = 3` se `j = 4`; aur `i = 4` se kuch nahi. Ye 6 pairs hain, yaani `4 × 3 / 2`.

Phir gcd. Lesson wala Euclid loop: jab tak `b` 0 nahi hai, `r = a % b` karo, phir `a = b`, phir `b = r`. Jab `b` 0 ho jaaye, `a` hi gcd hai. `a = 4, b = 6` ke liye: pehle `r = 4`, to `a = 6, b = 4`. Phir `r = 2`, to `a = 4, b = 2`. Phir `r = 0`, to `a = 2, b = 0`. gcd 2 hai.

**Udaharan 1:** `5` → `9`

Kyun ye example? Ye pehla sample hai. 10 pairs me se sirf `(2, 4)` ek divisor share karta hai. Aap sabko haath se list karke ginti check kar sakte ho.

**Udaharan 2:** `1` → `0`

Kyun ye example? Ye doosra sample hai. Bahar wala loop ek baar chalta hai, par andar wala loop `j = 2 .. 1` bilkul nahi chalta. Ginti 0 hi rehti hai.

**Udaharan 3:** `4` → `5`

Kyun ye example? Ye copy wali galti pakadta hai. Agar `a = i` har row me ek hi baar set ho, to `i = 2` ke liye pehla pair `(2, 3)` `a = 1` chhod deta hai. Agla pair `(2, 4)` phir `gcd(1, 4)` ki tarah test hota hai, jo 1 hai, aur wo galti se gin liya jaata hai.

**Udaharan 4:** `6` → `11`

Kyun ye example? Gear 6, 2, 3 aur 4 ke saath divisor share karta hai. Kul 4 pairs fail hote hain: `(2, 4)`, `(2, 6)`, `(3, 6)` aur `(4, 6)`. 15 pairs me se 4 ghatao to 11.

| n | Saare pairs | gcd > 1 wale pairs | Jawab |
|---|---|---|---|
| 1 | 0 | koi nahi | 0 |
| 4 | 6 | (2, 4) | 5 |
| 5 | 10 | (2, 4) | 9 |
| 6 | 15 | (2, 4), (2, 6), (3, 6), (4, 6) | 11 |

**Observations.**

- Euclid loop chhota hai. 2000 ke paas ke numbers ke liye bhi ye zyada se zyada lagbhag 16 rounds me khatam hota hai, aur aam taur par 3 ya 4 me.
- Agar shuru me `a < b` ho, to pehla round bas unhe adla-badli karta hai, kyunki `a % b` `a` hi hai. To `i` aur `j` ka order maayne nahi rakhta.
- Jab `n` bada ho, to har 100 me se lagbhag 61 pairs coprime hote hain. `n = 2000` ke liye jawab 1216587 hai.

### Brute force

Bade gear ki taraf se gino. Har `j` ke liye, gcd 1 wale chhote gears `i` ki ginti ko `phi(j)` kehte hain. Ye `j` ke prime factors se milti hai: `j` se shuru karo, aur `j` ko divide karne wale har alag prime `p` ke liye `phi / p` ghatao. `phi(2) + phi(3) + ... + phi(n)` jodo.

```text
READ n
total ← 0
FOR j FROM 2 TO n:
    phi ← j, m ← j
    FOR p FROM 2 WHILE p × p ≤ m:
        IF m MOD p = 0 THEN
            divide m by p until it no longer divides
            phi ← phi − phi / p
    IF m > 1 THEN phi ← phi − phi / m
    total ← total + phi
PRINT total
```

Ye achha check hai, kyunki ye kabhi gcd nahi nikalta aur kabhi pairs nahi dekhta. Par ye ek formula (Euler's totient) use karta hai jo ye chapter nahi sikhata, to ye sirf main solution test karne ke liye hai.

### Optimal

```text
READ n
count ← 0
FOR i FROM 1 TO n:
    FOR j FROM i + 1 TO n:
        a ← i
        b ← j
        WHILE b ≠ 0:
            r ← a MOD b
            a ← b
            b ← r
        IF a = 1 THEN count ← count + 1
PRINT count
```

Copies `a ← i` aur `b ← j` beech wale loop ke andar hain. To har pair apne asli numbers se nayi shuruaat karta hai.

**Ek galat mod: Euclid ko khud `i` aur `j` par chalana.** Agar loop `i = j` aur `j = r` karta hai, to wo loop counters badal deta hai. Pehle pair ke baad `i` 1 ho sakta hai aur `j` 0, aur loops apni jagah bhool jaate hain. Wo hamesha ke liye bhi chal sakte hain.

**Ek aur galat mod: `a = i` ko beech wale loop se pehle copy karna.** Ye saaf lagta hai, kyunki us row me `i` nahi badalta. Par `a` badalta hai: Euclid loop usme gcd chhod deta hai. Agla `j` phir `i` se nahi, us gcd se test hota hai. `n = 4` ke liye jawab 6 ho jaata hai.

> **Note:** Achhi aadat: agar koi loop kuch numbers badlega, to unhe us loop se theek pehle, usi block me, naye variables me copy karo. Tab aur kuch nahi chhua jaata.

## Code likho

Submit karne se pehle ye check karo:

- Kya `i` 1 se `n` tak, aur `j` `i + 1` se `n` tak jaata hai?
- Kya `a = i` aur `b = j` andar wale loop ke andar, har pair ke liye, set hote hain?
- Kya Euclid loop `b` 0 hone par rukta hai, aur kya tab gcd `a` me hai?
- Kya loops kabhi `i` ya `j` nahi badalte?
- Kya `count` ek baar, bahar wale loop se pehle, 0 set hota hai?
- Kya `5`, `1` aur `4` par `9`, `0` aur `5` chhapta hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample `5` par code ka dry run karte hain.

[[visual:coprime-dry-run]]

| i | j values | gcd 1? | row ke baad count |
|---|---|---|---|
| 1 | 2, 3, 4, 5 | saare 4 | 4 |
| 2 | 3, 4, 5 | 3 aur 5 haan, 4 nahi | 6 |
| 3 | 4, 5 | dono | 8 |
| 4 | 5 | haan | 9 |
| 5 | koi nahi | - | 9 |

Program `9` chhapta hai.

**Time complexity (samay) kya hai?** `n × (n − 1) / 2` pairs hain, aur har gcd O(log n) rounds leta hai. To ye O(n² log n) hai. `n = 2000` ke liye ye lagbhag 2 × 10^6 pairs hain, har ek ke kuch rounds, jo C++ aur Java me tez hai aur Python me lagbhag 1 second.

**Space complexity kya hai?** O(1): bas `n`, `i`, `j`, `a`, `b`, `r` aur `count`.

**Dilchasp observations.**

- Jab `j = i + 1`, gcd hamesha 1 hota hai: paas-paas ke 2 numbers kabhi divisor share nahi karte. To aakhri row ko chhodkar har row me kam se kam 1 gina hua pair hai.
- Agar `j` prime hai, to har chhota `i` ginta hai. `n = 13` ke liye gear 13 ki row 12 jodti hai.

**Aam galtiyan.**

- `j` 1 se shuru, to jawab `2 × count + 1` ho jaata hai.
- `a = i` andar wale loop ke bahar copy karna, to badli hui value dobara use hoti hai.
- Euclid ko seedha `i` aur `j` par chalana, jo loops tod deta hai.
- Aakhri `a` 1 hone ki jagah `a == 0` ya `b == 1` par ginna.
- `i` ko 2 se shuru karna, jo gear 1 wale `n − 1` pairs bhool jaata hai.

> **Note:** Pair ginti ke liye hamesha ek chhota `n` haath se test karo. `n = 4` me sirf 6 pairs hain, to aap unhe list karke program se mila sakte ho.

**Related problems.** `gcd-by-remainder` akela Euclid loop hai. `t-cases-gcd-of-list` wahi loop kai baar chalata hai, jaise hum yahan har pair ke liye ek baar chalate hain.

**Interview follow-up.** `n = 10^6` ke liye ise tez kaise banaoge? Brute wala idea lo: jawab `j` ke liye 2 se `n` tak `phi(j)` ka sum hai, aur ek sieve `n` numbers ki list ke saath har `phi(j)` lagbhag O(n log log n) time me nikal sakta hai.

**Har pair ek baar ginne ke liye `j` ko `i + 1` se chalao, aur `a = i`, `b = j` andar wale loop ke andar copy karo, kyunki Euclid loop jin numbers par kaam karta hai unhe badal deta hai.**
