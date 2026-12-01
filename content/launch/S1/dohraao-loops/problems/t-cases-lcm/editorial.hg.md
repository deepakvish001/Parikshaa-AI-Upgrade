## Samasya

**`T` tests hain (1 ≤ T ≤ 10^4). Har test me 2 blink times `a` aur `b` hain (1 ≤ a, b ≤ 10^9). Har test ke liye `lcm(a, b)` chhapo, 0 ke baad pehla time jab dono lamps saath blink karte hain.**

```text
Input:  4
        4 6
        5 7
        8 8
        1 9
Output: 12
        35
        8
        9
```

Ye problem module ke 2 loop ideas milati hai: multiple-test-cases chapter ka `T`-case loop, aur while-loop chapter ka Euclid ka remainder loop. Iske upar numbers ki ek baat aati hai, aur size ka ek sawaal.

## Samasya samjho

**Input.** Line 1 me `T` hai. Phir har test `a` aur `b` wali 1 line hai. Starter khaali hai, isliye sab kuch aap padhte ho.

- lcm kya hai? Sabse chhota number jise `a` aur `b` dono divide karein. 4 aur 6 ke liye 4 ke multiples 4, 8, 12, ... hain aur 6 ke 6, 12, ... Pehla common 12 hai.
- Iska gcd se kya rishta hai? `gcd(a, b) × lcm(a, b) = a × b`. Isliye `lcm = a × b / gcd`. 4 aur 6 ke liye: 24 / 2 = 12.
- Jawab kitna bada ho sakta hai? Agar `a` aur `b` ka koi divisor common nahi, to lcm `a × b` hai, 10^18 tak. Uske liye 64 bits chahiye. 32-bit `int` lagbhag 2.1 × 10^9 par ruk jaata hai.
- Kya `a` aur `b` ka order maayne rakhta hai? Nahi. `lcm(6, 4)` bhi 12 hai.
- Kya jawab dono numbers se chhota ho sakta hai? Nahi. Ye kam se kam 2 me se bade wale jitna hai, jaise `lcm(7, 49) = 49`.

**Output.** `T` lines, har test ka ek lcm.

> **Note:** Yahan har input value `int` me aa jaati hai, par jawab nahi. Sirf input bounds nahi, **jawab** ka aur har **beech wali** value ka size dekho.

## Hal tak pahuncho

Ek test ke plan me 3 steps hain.

1. 2 numbers copy karo: `x = a`, `y = b`.
2. Copies par Euclid ka loop chalao: `r = x % y; x = y; y = r;` jab tak `y` 0 na ho. Ab `g = x` gcd hai.
3. `a / g * b` chhapo.

Phir 3 steps ko `T` loop me lapeto. Copies isliye zaroori hain kyunki Euclid ka loop jin numbers par chalta hai unhe badal deta hai. Step 3 ko original `a` aur `b` chahiye.

`a * b / g` ki jagah `a / g * b` kyun? Dono same value dete hain, kyunki `g` `a` ko bilkul divide karta hai. Par pehle divide karne se beech wala number chhota rehta hai. `a / g` zyada se zyada 10^9 hai, aur phir ek multiply jawab deta hai. Pehle product karne par beech wala `a × b` pehle hi 10^18 hai.

**Udaharan 1:** `4 6` → `12`

Kyun ye example? Ye sample 1 ka pehla case hai. 4 aur 6 par Euclid `(4, 6)`, `(6, 4)`, `(4, 2)`, `(2, 0)` chalta hai, isliye `g = 2`. Phir 4 / 2 × 6 = 12.

**Udaharan 2:** `5 7` aur `8 8` aur `1 9` → `35`, `8`, `9`

Kyun ye example? Ye 3 cases special shapes dikhate hain. Jin numbers me kuch common nahi, wo apna product dete hain. Barabar numbers khud wahi number dete hain. 1 doosra number deta hai. Aapke code ko inme se kisi ke liye extra `if` nahi chahiye hona chahiye.

**Udaharan 3:** `1000000000 999999999` → `999999999000000000`

Kyun ye example? Ye sample 2 se hai. 2 numbers padosi hain, isliye unka gcd 1 hai, aur lcm poora product hai. Ye sabse bada jawab wala type hai, 10^18 ke paas.

**Udaharan 4:** `600000000 400000000` → `1200000000`

Kyun ye example? Ye bhi sample 2 se hai. Jawab `int` me aa jaata hai, par product `a × b` 2.4 × 10^17 hai. Isliye jo program `int` me pehle multiply karta hai wo tab bhi toot jaata hai jab jawab chhota dikhe.

| a | b | g | a / g | lcm |
|---|---|---|---|---|
| 4 | 6 | 2 | 2 | 12 |
| 5 | 7 | 1 | 5 | 35 |
| 600000000 | 400000000 | 200000000 | 3 | 1200000000 |

**Observations.**

- 10^9 tak ke numbers ke liye Euclid ko zyada se zyada lagbhag 45 passes chahiye, isliye har test bahut fast hai.
- Har test alag hai. `x`, `y` aur `g` case loop ke andar naye bante hain.
- Yahan `a × b` bhi `long long` me aa jaata hai, kyunki 10^18 9.2 × 10^18 se neeche hai. Pehle divide karna phir bhi sahi aadat hai: ye tab bhi kaam karta hai jab aap baad me poori list par lcm fold karte ho.

### Brute force

Euclid chhod do. Dono numbers ko trial division se prime factors me todo, aur har prime ko uski 2 powers me se badi wali tak lo.

```text
READ T
REPEAT T TIMES:
    READ x, y
    lcm ← 1
    d ← 2
    WHILE d × d ≤ max(x, y):
        count how many times d divides x (ea) and y (eb), dividing them out
        lcm ← lcm × d ^ max(ea, eb)
        d ← d + 1
    multiply lcm by what is left of x and of y (1 or a prime, once if equal)
    PRINT lcm
```

Ye sahi hai, par har test lagbhag 31623 steps le sakta hai. 10^4 tests ke saath ye 3 × 10^8 steps se zyada hai.

### Optimal

```text
READ T
REPEAT T TIMES:
    READ a, b              (64-bit)
    x ← a
    y ← b
    WHILE y ≠ 0:
        r ← x % y
        x ← y
        y ← r
    g ← x
    PRINT a / g × b
```

**Ek galat mod: `int a, b;` aur `a * b / g`.** Values `int` me aati hain, isliye `int` safe lagta hai. Chahe aap jawab `long long` me store karo, product `a * b` pehle `int` me banta hai, aur ghoom jaata hai. Tab doosra sample dono lines par galat numbers chhaapta hai.

**Ek aur galat mod: khud `a` par Euclid.** Maan lo aap `b` copy karte ho par loop `a` par chalate ho. gcd sahi aata hai. Par `a` ab `g` ke barabar hai, isliye `a / g * b` bas `b` hai. `4 6` ke liye program `6` chhaapta hai.

> **Note:** C++ aur Java me `a * b` ka type `a` aur `b` se aata hai, us variable se nahi jisme aap store karte ho. `int` values ke saath `long long lcm = a * b;` phir bhi 32 bits me multiply karta hai. Values ko shuru se `long long` banao.

## Code likho

Submit karne se pehle ye check karo:

- Kya aap `T` padhte ho, phir bilkul `T` pairs?
- Kya `a`, `b` aur jawab `long long` (Java `long`) hain? C me, kya aap `%lld` se chhaapte ho?
- Kya Euclid copies par chalta hai, taaki `a` aur `b` na chhue jaayein?
- Kya aap pehle divide karke `a / g * b` chhaapte ho?
- JavaScript me, kya aakhri multiply `BigInt` hai, kyunki jawab 2^53 ke paar ja sakta hai?
- Kya samples `12 35 8 9` aur `999999999000000000 1200000000` chhaapte hain, har line me ek?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:lcm-dry-run]]

| tc | a | b | g | chhapa |
|---|---|---|---|---|
| 1 | 4 | 6 | 2 | 12 |
| 2 | 5 | 7 | 1 | 35 |
| 3 | 8 | 8 | 8 | 8 |
| 4 | 1 | 9 | 1 | 9 |

Har row me `a` aur `b` wahi values hain jo padhi gayi thi. Euclid ne sirf copies ko chalaya.

**Time complexity (samay) kya hai?** Har test ek Euclid loop hai, O(log(max(a, b))), zyada se zyada lagbhag 45 passes. Isliye poora program O(T × log(max(a, b))) hai, 10^6 steps se kaafi kam. Brute force O(T × sqrt(max(a, b))) hai.

**Space complexity kya hai?** O(1): har test me kuch numbers. Java lines ko `StringBuilder` me jama karta hai taaki end me ek baar chhape.

**Interesting observations.**

- `lcm(a, b) = a × b` bilkul tab hota hai jab `gcd(a, b) = 1`. 65536 aur 65537 jaise padosiyon ka gcd hamesha 1 hota hai.
- Agar ek number doosre ko divide karta hai, to lcm bada wala hai. Euclid ise zyada se zyada 2 passes me dhoondh leta hai.

**Common mistakes.**

- `int` use karna, jisse `a * b` ghoom jaata hai.
- `a` aur `b` par Euclid chala kar phir badli hui values use karna.
- JavaScript me plain numbers ke saath `a * b / g` likhna, jo 2^53 ke paar aakhri digits kho deta hai.
- lcm ki jagah `g` (gcd) chhaapna.

> **Note:** Overflow ke liye jaan boojh kar worst case test karo: gcd 1 wale 2 bade numbers, jaise `999999937 999999929`. Agar wo jawab sahi hai, to chhote bhi sahi honge.

**Related problems.** `t-cases-gcd-of-list` wahi Euclid loop use karti hai, har case me ek list par fold karke. `gcd-by-remainder` ek pair ke liye Euclid ka loop hai. `t-cases-steps-to-zero` ek aur `T`-case problem hai jisme har case ke andar while loop hai.

**Interview follow-up.** Agar har test me `n` numbers hon aur aapko sabka lcm chahiye to? Aap fold karte ho: `l = lcm(l, next)` ek ek number karke. Tab pehle divide karna optional nahi rehta, aur jawab khud 10^18 ke paar ja sakta hai. Aapko ek limit chahiye hogi, ya har multiply se pehle check ki result ab bhi fit hota hai.

**Copies par Euclid chalao, `a / g * b` 64 bits me chhapo, aur bina common divisor wale 2 bade numbers se test karo.**
