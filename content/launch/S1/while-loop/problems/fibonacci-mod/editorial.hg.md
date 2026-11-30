## Samasya

**0 se 1000000 tak ka ek poora number `n`. `F(0) = 0`, `F(1) = 1` aur `F(i) = F(i - 1) + F(i - 2)` ke saath, 2 values rakhne wale `while` loop se `F(n) % 1000000007` chhapo.**

```text
Input:  6
Output: 8
```

Har Fibonacci number ko apne se pehle ke 2 chahiye. Isliye loop ko 2 values ek round se agle round tak le jaani hain, aur har round me dono ko 1 step aage badhana hai. Yahi khiskaana yahan ka poora hunar hai, aur isme 1 round ya 1 line se galti karna aasaan hai. Doosra hunar remainder hai. `F(1000000)` me 200000 se zyaada digits hain, par agar hum har round me `% 1000000007` lein, to humari values lagbhag 2 × 10^9 se kabhi aage nahi jaati.

## Samasya samjho

**Input.** Ek number `n`. Starter ne use pehle se padh liya hai.

- Kya `n` 0 ho sakta hai? **Haan.** `F(0) = 0`, isliye 0 chhapo. Loop zero baar chal sakna chahiye.
- Kya `n` 1 ho sakta hai? **Haan.** `F(1) = 1`.
- 1000000007 kyun? Remainders ke liye ye aam choice hai: ye prime hai, 10^9 se thoda upar hai, aur isse neeche ki 2 values jodne par 2000000014 se kam aata hai, jo abhi bhi 32-bit `int` me fit hota hai.

**Output.** Ek number: `F(n)` ko 1000000007 se divide karne ka remainder.

**Process.** `a = F(i)` aur `b = F(i + 1)` rakho, `i = 0` se shuru karke. Har round `i + 1` par jao: naya `a` purana `b` hai, aur naya `b` purana `a + b` hai. `n` rounds ke baad `a` hi `F(n)` hai.

> **Note:** Jod ka remainder sirf uske hisson ke remainders par nirbhar karta hai: `(x + y) % m` barabar hai `(x % m + y % m) % m` ke. Isiliye hum har round me `% MOD` le sakte hain aur phir bhi aakhri remainder sahi aata hai.

## Hal tak pahuncho

Chalo Ponni ki kolam rows haath se ginte hain.

**Udaharan 1:** `6` → `8`

Rows 0 se 6: 0, 1, 1, 2, 3, 5, 8.

Kyun ye example? Ye pehla sample hai. Ye itna chhota hai ki har round follow ho sake, aur jawab abhi bhi 1000000007 se neeche hai, isliye mod abhi kuch nahi karta.

**Udaharan 2:** `0` → `0`

Kyun ye example? `i = 0` aur condition `i < n` ke saath loop zero baar chalta hai aur `a` abhi bhi 0 hai. Jo code `while (i <= n)` chalata hai wo ek baar chalta hai aur 1 chhapta hai.

**Udaharan 3:** `45` → `134903163`

Kyun ye example? `F(44) = 701408733` 1000000007 se neeche ka aakhri Fibonacci number hai. `F(45) = 1134903170` usse upar ka pehla hai, aur 1134903170 - 1000000007 = 134903163. Yahin mod pehli baar maayne rakhta hai.

**Udaharan 4:** `93` → `720754435`

Kyun ye example? `F(92)` abhi bhi signed 64-bit number me fit hota hai, par `F(93)` lagbhag 1.2 × 10^19 hai, 2^63 - 1 se upar. Jo code bina mod ke jodta hai aur mod sirf aakhir me leta hai, wo yahan pehle hi ghoom chuka hai.

**Observations.**

- Jab `F(i)` aur `F(i + 1)` mil gaye, to `F(0)` se `F(i - 1)` ki kabhi zaroorat nahi. 2 variables kaafi hain.
- Mod ke baad har value zyaada se zyaada 1000000006 hai, isliye `a + b` zyaada se zyaada 2000000012 hai.
- Loop theek `n` rounds chalta hai. Ye gina hua loop hai, jo `while` aur counter `i` se likha gaya hai.

### Brute force

Python ke integers kabhi overflow nahi hote. Isliye hum asli `F(n)`, uske saare digits ke saath, nikaal sakte hain, aur remainder aakhir me ek baar le sakte hain:

```text
READ n
a ← 0, b ← 1, k ← 0
WHILE k < n:
    (a, b) ← (b, a + b)        exact, no mod
    k ← k + 1
PRINT a % 1000000007
```

Ye achha checker hai, kyunki isme galat karne ko koi mod hi nahi. Par row 1000000 tak numbers me 200000 digits hote hain, aur har jod ko un sab par chalna padta hai. C, C++ ya Java me ye tareeka usse bahut pehle overflow ho jaata hai.

### Optimal

```text
READ n
a ← 0                 (F(i))
b ← 1                 (F(i + 1))
i ← 0
WHILE i < n:
    c ← (a + b) % MOD
    a ← b
    b ← c
    i ← i + 1
PRINT a
```

Loop ke 3 hisse: start `i ← 0` hai, `a`, `b` ko `F(0)` aur `F(1)` par set karke. Condition `i < n` hai. Change `i` aur dono values ko 1 step aage le jaata hai.

**Ek galat mod: 1 round zyaada.** `while (i <= n)` natural lagta hai, kyunki "humein row `n` chahiye". Par ye `n + 1` rounds chalta hai, isliye `a` `F(n + 1)` par khatam hota hai. Sample `6` 13 chhapta hai, aur `0` 1 chhapta hai.

**Ek aur galat mod: mod sirf aakhir me.** C++ ya Java me `long` asli values `F(92)` tak rakhta hai. `F(93)` 2^63 - 1 se aage jaakar ek galat number me ghoom jaata hai, aur har baad ki value usi se banti hai. Print par `% MOD` lena bahut der hai.

**Teesra galat mod: update ka order.** `a = b;` aur phir `b = a + b;` **naya** `a` padhta hai, jo pehle se `b` hai. Isliye `b` bas double hota hai, aur `6` 32 chhapta hai.

> **Note:** Likh lo ki har variable ka matlab kya hai, jaise "`a` hai `F(i)`". Phir check karo ki ye loop se pehle, har round ke baad, aur loop khatam hone par sach hai. Wahi ek line `<` ya `<=` ka sawaal suljha deti hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya tum `i = 0`, `a = 0`, `b = 1` se shuru karte ho?
- Kya condition `i < n` hai?
- Kya tum `a` badalne se **pehle** `c = (a + b) % MOD` nikaalte ho?
- Phir `a = b`, `b = c`, aur `i` me 1 jodte ho?
- Kya tum `long long` / `long` (64 bits) use karte ho, taaki jod har haal me safe rahe?
- Kya tum `a` chhapte ho, `b` nahi?

[[code-tabs]]

Python me `a, b = b, (a + b) % MOD` ek line me khiskaana kar deta hai. C, C++ aur Java me extra variable `c` wahi kaam karta hai.

## Jaancho aur seekho

Chalo pehle sample `6` par code ka dry run karte hain.

[[visual:fibonacci-mod-dry-run]]

| round ke baad i | a = F(i) | b = F(i + 1) |
|---|---|---|
| 0 (start) | 0 | 1 |
| 1 | 1 | 1 |
| 2 | 1 | 2 |
| 3 | 2 | 3 |
| 4 | 3 | 5 |
| 5 | 5 | 8 |
| 6 | 8 | 13 |

Ab `i` 6 hai, `i < n` false hai, aur `a = 8` chhapta hai.

**Time complexity (samay) kya hai?** O(n): har row ka 1 round, har round me 1 jod aur 1 remainder. `n = 1000000` ke liye ye turant hai. Brute force bahut dheema hai, kyunki uske jod 200000 digits tak ke numbers par chalte hain.

**Space complexity kya hai?** O(1): `a`, `b`, `c` aur `i`.

**Dilchasp observations.**

- 2 values jo har round **dono** aage badhti hain, baad ke kai loops ka dil hain: sliding windows, prefix sums, aur kisi game ki agli 2 states.
- Mod humare numbers chhote rakhta hai, par asli size chhupa deta hai. `F(1000000)` 200000 se zyaada digits ka number hai, aur hum use kabhi dekhte hi nahi.

**Aam galtiyan.**

- `while (i <= n)`, jo `F(n + 1)` deta hai.
- Jod bachaane se pehle `a = b`, isliye values double hoti hain.
- Loop me `% MOD` nahi, isliye `F(93)` se `long` overflow hota hai.
- `a` ki jagah `b` chhapna.

> **Note:** Kisi bhi "2 values rakho" loop ke liye pehle `n = 0`, `n = 1` aur `n = 2` test karo. Ye 3 chhote inputs start values, condition aur update order pakad lete hain.

**Related problems.** `biggest-and-where` bhi values ko round se round le jaata hai, par unhe sirf ek condition par badalta hai. `first-power-over-limit` jodne ki jagah guna karta hai, aur value overflow hone se pehle rukna hota hai.

**Interview follow-up.** `n` seedhiyan kitne tareekon se chadh sakte ho, har move me 1 ya 2 seedhi lekar? Ye wahi loop hai khiske hue start ke saath: jawab `F(n + 1)` hai. Batao ki start values tumhe kaise pata, 1 aur 2 seedhiyon ke tareeke haath se gin kar.

**`a = F(i)` aur `b = F(i + 1)` rakho, overwrite se pehle jod nikaalo, har round mod lo, aur `i < n` par ruko.**
