## Samasya

**Nasreen ka maths club kisi number `n` (1 ≤ n ≤ 10^12) ko perfect kehta hai jab `n` ke alawa uske divisors ka sum bilkul `n` ho. `PERFECT` ya `NOT PERFECT` chhapo, aise loop se jo `i × i` ke `n` se bada hote hi ruk jaaye.**

```text
Input:  28
Output: PERFECT
```

Ye problem divisors ginne wali hi jodiyan use karta hai, par ab hum unhe jodte hain. Jodne se 2 naye khatre aate hain: sum bada ho jaata hai, aur sum me ek bhi galat number poora jawab palat deta hai.

## Samasya samjho

**Input.** Ek poora number `n`. Starter ne ise pehle hi ek 64-bit box me padh liya hai.

- Kya `n` 1 ho sakta hai? **Haan.** Uska akela divisor 1 hai, jo khud `n` hai. To khud ke alawa divisors ka sum 0 hai, aur 0, 1 nahi hai. Jawab `NOT PERFECT` hai.
- Kya `n` perfect square ho sakta hai, jaise 36? **Haan.** Tab 6 khud se jodi banata hai, aur use sirf ek baar jodna hai.
- Sum kitna bada ho sakta hai? 10^12 tak ke number ke saare divisors milkar 10^12 ke kuch guna tak jaate hain. Iske liye `n` ki tarah 64 bits chahiye.

**Output.** Ek line: `PERFECT` ya `NOT PERFECT`, capitals me, doosre me ek space ke saath.

> **Note:** "Khud ke alawa divisors" ka matlab hai `n` ko chhodo, par 1 ko rakho. 6 ke liye list 1, 2 aur 3 hai, aur 1 + 2 + 3 = 6, to 6 perfect hai.

## Hal tak pahuncho

Ginne wale problem ki tarah, divisors jodiyon (i, n / i) me aate hain, aur chhote wale ke liye `i × i ≤ n` hota hai. To ek chhota loop har divisor tak pahunch sakta hai. Sabse aasaan plan: **saare** divisors jodo, `n` samet, aur end me `n` ghata do. Jodi (1, n) se `n` andar aata hai, isliye wo ghatane ke liye hamesha maujood hota hai.

**Udaharan 1:** `28` → `PERFECT`

Kyun ye example? Ye pehla sample hai. Loop `i` ko 1 se 5 tak try karta hai. Hits hain 1, 2 aur 4, jo jodiyan (1, 28), (2, 14) aur (4, 7) dete hain. Saare divisors ka sum 1 + 28 + 2 + 14 + 4 + 7 = 56 hai. 28 ghatao to 28 bachta hai, jo `n` ke barabar hai. To ye perfect hai.

**Udaharan 2:** `12` → `NOT PERFECT`

Kyun ye example? Ye doosra sample hai. Jodiyan hain (1, 12), (2, 6) aur (3, 4). Total 28 hai, aur 28 − 12 = 16. 16, 12 se zyada hai, isliye jawab `NOT PERFECT` hai. Aisa number jiska sum bahut bada ho, yahan bas "not perfect" hai.

**Udaharan 3:** `36` → `NOT PERFECT`

Kyun ye example? 36 ek perfect square hai. Jodiyan hain (1, 36), (2, 18), (3, 12), (4, 9) aur (6, 6). 6 ko ek baar jodne par total 91 hai, aur 91 − 36 = 55. Agar code 6 ko do baar jode, to 97 aur 61 aate hain. Dono 36 nahi hain, to yahan jawab wahi rehta hai, par sum galat hai, aur 1 par ye jawab badal deta hai.

**Udaharan 4:** `1` → `NOT PERFECT`

Kyun ye example? Sabse chhota input, aur jaal bhi. `i = 1` par jodi (1, 1) hai, jo ek hi divisor hai. Total 1 hai, phir 1 − 1 = 0, aur 0, 1 nahi hai. Agar partner ko do baar jodo, to total 2 hai, phir 2 − 1 = 1, aur code galti se `PERFECT` bolta hai.

| n | Mili jodiyan | Saare divisors ka sum | n ghata kar | Jawab |
|---|---|---|---|---|
| 1 | (1, 1) | 1 | 0 | NOT PERFECT |
| 6 | (1, 6), (2, 3) | 12 | 6 | PERFECT |
| 12 | (1, 12), (2, 6), (3, 4) | 28 | 16 | NOT PERFECT |
| 28 | (1, 28), (2, 14), (4, 7) | 56 | 28 | PERFECT |

**Observations.**

- Number bilkul tab perfect hai jab uske **saare** divisors ka sum `2 × n` ho. Hamara "sab jodo, phir `n` ghatao" plan wahi test hai.
- Jodi (i, i) sirf perfect squares me aati hai, aur use ek baar jodna hai.
- Perfect numbers bahut kam hain. 10^12 tak sirf 7 hain: 6, 28, 496, 8128, 33550336, 8589869056 aur 137438691328. Aakhri 2 kisi bhi 32-bit `int` se bade hain.

### Brute force

1 se `n − 1` tak har number jo `n` ko divide kare use jodo, phir compare karo.

```text
READ n
total ← 0
FOR d FROM 1 TO n − 1:
    IF n MOD d = 0 THEN total ← total + d
IF total = n THEN PRINT "PERFECT" ELSE PRINT "NOT PERFECT"
```

Ye niyam ka seedha matlab hai, isliye achha check hai. Par ye `n` rounds karta hai, sabse bade input par lagbhag 10^12. Ye bahut dheema hai.

### Optimal

```text
READ n
total ← 0
FOR i FROM 1 WHILE i × i ≤ n:
    IF n MOD i = 0 THEN
        total ← total + i
        IF i ≠ n / i THEN total ← total + n / i
total ← total − n
IF total = n THEN PRINT "PERFECT" ELSE PRINT "NOT PERFECT"
```

**Ek galat mod: `n` ghatana bhool jaana.** Loop jodi (1, n) dhoondhta hai, to `n` total ke andar baitha hai. Agar total ko seedha `n` se compare karo, to total hamesha bada hota hai, aur koi number kabhi perfect nahi hota. 6 par code `NOT PERFECT` bolta hai. Aur 1 par `PERFECT` bolta hai, kyunki total bilkul 1 hai.

**Ek aur galat mod: `int` total.** 8589869056 ke saare divisors ka total 17179738112 hai. Ye `int` limit ka lagbhag 8 guna hai, to `int` total ghoom jaata hai aur test fail hota hai. `total` ko `n` ki tarah 64 bits me rakho.

> **Note:** Loop ke baad ek baar `n` ghatana, loop ke andar "kya ye divisor `n` hai?" check karne se zyada aasaan hai. Jodi (1, n) hamesha `n` laati hai, to ek subtraction hamesha use nikaal deta hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya `n`, `i` aur `total` teeno 64-bit hain?
- Kya loop 1 se shuru hota hai aur tab tak chalta hai jab tak `i * i <= n`?
- Kya `n / i` sirf tab jodte ho jab wo `i` ke barabar na ho?
- Kya loop ke baad ek baar `n` ghatate ho?
- Kya bilkul `PERFECT` ya `NOT PERFECT` chhapte ho?
- Kya `28` par `PERFECT` chhapta hai, aur `1` par `NOT PERFECT`?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample `28` par code ka dry run karte hain.

[[visual:perfect-dry-run]]

| i | 28 % i | Joda | total |
|---|---|---|---|
| 1 | 0 | 1 aur 28 | 29 |
| 2 | 0 | 2 aur 14 | 45 |
| 3 | 1 | – | 45 |
| 4 | 0 | 4 aur 7 | 56 |
| 5 | 3 | – | 56 |

`i = 6` par `6 × 6 = 36 > 28`, to loop khatam hota hai. Phir `total = 56 − 28 = 28`, jo `n` ke barabar hai, aur `PERFECT` chhapta hai.

**Time complexity (samay) kya hai?** O(√n): 10^12 ke liye zyada se zyada lagbhag 10^6 rounds. Brute force O(n) hai.

**Space complexity kya hai?** O(1): bas `n`, `i` aur `total`.

**Dilchasp observations.**

- Hamari list ka har perfect number even hai. Aaj tak kisi ko odd perfect number nahi mila, aur kisi ne ye prove bhi nahi kiya ki aisa koi nahi hai.
- 6 = 1 + 2 + 3 aur 6 = 1 × 2 × 3 bhi. Ye sirf 6 ke liye ek mazedaar sanyog hai.

**Aam galtiyan.**

- `n` ko sum me rakhna, to kuch bhi perfect nahi aur 1 perfect dikhta hai.
- Square root ko do baar jodna, to 1 perfect dikhta hai.
- `int` total, jo bade perfect numbers par overflow hota hai.
- `n` ki jagah 1 ko chhod dena.
- Sahi words ki jagah `Perfect` ya `NOTPERFECT` chhapna.

> **Note:** Divisor wale problem me hamesha 1 test karo. Ye akela number hai jahan jodi (1, n) hi jodi (i, i) bhi hai, to ek hi case me 2 niyam milte hain.

**Related problems.** `count-divisors-fast` wahi loop divisors jodne ki jagah ginne ke liye use karta hai. `second-largest-value` ek aur loop hai jo "ab tak kya dekha" ka dhyan se hisaab rakhta hai.

**Interview follow-up.** Numbers ko 3 kism me kaise baantoge: perfect (sum `n` ke barabar), "abundant" (sum `n` se zyada) aur "deficient" (sum kam)? Loop wahi rehta hai. Bas aakhri step badalta hai: total ko `n` se `<`, `==` aur `>` se compare karo.

**`i * i <= n` tak har jodi (i, n / i) ke dono member jodo, square root sirf ek baar, total 64 bits me rakho, end me `n` ghatao, aur `n` se compare karo.**
