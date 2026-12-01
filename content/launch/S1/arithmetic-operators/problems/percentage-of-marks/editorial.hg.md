## Samasya

**Ek student ko `t` me se `o` marks mile (1 ≤ t ≤ 1000, 0 ≤ o ≤ t). Percentage `o × 100 / t` chhapo, neeche kaat kar poora number, kabhi upar round nahi.**

```text
Input:  437 500
Output: 87
```

Formula ek line ka hai. Poori seekh us line ke **order** me hai. Poore numbers ke saath `o * 100 / t` aur `o / t * 100` kaagaz par ek jaise dikhte hain, par code me bilkul alag jawab dete hain.

## Samasya samjho

**Input.** Ek line me 2 poore numbers, `o` aur `t`. Starter ne inhe pehle hi `int` variables me padh liya hai.

- `o × 100` kitna bada ho sakta hai? Zyada se zyada 1000 × 100 = 100000. Ye aaram se `int` me fit hota hai.
- Kya `o` 0 ho sakta hai? **Haan.** Tab jawab 0 hai.
- Kya `o` `t` ke barabar ho sakta hai? **Haan**, poore marks. Tab jawab 100 hai.
- Kya `t` 0 ho sakta hai? **Nahi.** `t` kam se kam 1 hai, isliye hum kabhi zero se divide nahi karte.

**Output.** 0 se 100 tak ek poora number, bina `%` sign ke.

**Process.** Maths class me percentage "100 me se" hota hai: aap `o / t` ko 100 ke total tak bada karte ho. Phir school ka niyam result ko neeche kaat kar poora number banata hai. 87.4 ban jaata hai 87, aur 66.67 ban jaata hai 66, 67 nahi.

> **Note:** "Neeche kaato, round mat karo" bilkul wahi hai jo poore number wala division karta hai. C, C++ ya Java me `43700 / 500` pehle se `87` hai. To agar hum formula achhe se sajaayein, to language kaatne ka kaam khud kar deti hai.

## Hal tak pahuncho

Chalo kuch marks haath se try karte hain.

**Udaharan 1:** `437 500` → `87`

Kyun ye example? Ye pehla sample hai. 437 × 100 = 43700, aur 43700 / 500 = 87.4, isliye jawab 87 hai. Ab doosra order try karo: poore numbers me 437 / 500 = 0, aur 0 × 100 = 0. Wahi formula, galat order, jawab 0.

**Udaharan 2:** `2 3` → `66`

Kyun ye example? Ye doosra sample hai. 200 / 3 = 66.67. Ye "kaato, round mat karo" wala niyam jaanchta hai: jo program round karta hai wo 67 chhaapta hai.

**Udaharan 3:** `999 1000` → `99`

Kyun ye example? 99.9 100 ke bahut kareeb hai, par kat kar 99 hota hai. Sirf poore marks 100 dete hain.

**Udaharan 4:** `29 100` → `29`

Kyun ye example? Ye bahut aasaan lagta hai: 100 me se 29 yaani 29%. Par jo program decimals use karta hai, jaise Python me `int(29 / 100 * 100)`, wo 28 chhaapta hai. 29 / 100 ki decimal value exact store nahi hoti, aur product 28.999999999999996 nikalta hai.

**Observations.**

- Agar `o < t`, to poore number wala `o / t` 0 hai. Isliye "pehle divide" har us student ko 0 deta hai jise poore marks nahi mile.
- Pehle multiply karne se saari jaankari bilkul aakhri step tak bachi rehti hai. Kaatna sirf ek baar, end me, hota hai.
- `o * 100` kabhi 100000 paar nahi karta, isliye yahan pehle multiply karna safe hai. Doosri problems me multiply karne se pehle size check karo.
- Jawab kabhi 100 paar nahi karta, kyunki `o ≤ t`.

### Brute force

Kaatne ka matlab seedha use karo. Jawab sabse bada poora `p` hai jo asli percentage se zyada nahi. "p ≤ o / t × 100" wahi hai jo "p × t ≤ o × 100", jisme decimals nahi chahiye:

```text
p ← 100
WHILE p × t > o × 100: p ← p − 1
PRINT p
```

Ye zyada se zyada 101 values try karta hai aur sirf poore numbers use karta hai. Isme loop chahiye, jo baad me aata hai, par ye pakka checker hai.

### Optimal

```text
READ o, t
scaled ← o * 100
p      ← scaled / t      (whole-number division)
PRINT p
```

Ek line me: `o * 100 / t`. Kyunki `*` aur `/` ek hi level par hain, wo left se right chalte hain, isliye `o * 100` pehle hota hai. Humein bilkul yahi order chahiye, bina brackets ke.

**Ek galat mod.** `o / t * 100`. Left se right, `o / t` pehle chalta hai. 437 / 500 ka poore number wala jawab 0 hai, aur `* 100` jo phenk diya gaya use wapas nahi la sakta. Har student ko 0 milta hai, aur poore marks ko 100. Lesson ne iske baare me chetaya tha: "Pehle multiply karo."

**Ek aur galat mod.** Rounding: Python me `round(o * 100 / t)`. Pehle sample par ye 87 deta hai, isliye sahi lagta hai. Par `2 3` par ye 67 deta hai, aur `199 200` par 100. Niyam kaatne ka hai, aur rounding alag niyam hai.

**Ek chupa hua galat mod.** Decimals: Python me `int(o / t * 100)`, ya C++ me `(int)((double)o / t * 100)`. Zyadatar ye chal jaata hai. Par computer decimals ko binary me rakhta hai, aur 0.29 exact store nahi ho sakta. Product 28.999999999999996 hai, aur kaatne par 28 aata hai.

> **Note:** Jab jawab poora number ho, har step poore numbers me rakho. Decimals naapne ke liye kaam ke hain, par exact ginti me wo chhoti galtiyan laate hain, aur kaatna chhoti galti ko galat jawab bana deta hai.

## Code likho

Submit se pehle ye check karo:

- Kya main `t` se divide karne se **pehle** 100 se multiply karta hoon?
- Kya main poore number wala division use karta hoon (Python me `//`, JavaScript me `Math.floor`)?
- Kya main `round` aur decimals se bachta hoon?
- Kya output sirf number hai, bina `%` sign ke?
- Kya maine `2 3` (66, 67 nahi) aur `29 100` (29, 28 nahi) test kiya?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `437 500` par dry-run karte hain.

[[visual:report-card-dry-run]]

| Step | o | t | scaled | p |
|---|---|---|---|---|
| read | 437 | 500 | – | – |
| scale | 437 | 500 | 43700 | – |
| divide | 437 | 500 | 43700 | 87 |

Phir `87` chhapta hai. Kaagaz par galat order se compare karo: pehla step `437 / 500` = 0 hota, aur table har baad wale column me 0 dikhati.

**Time complexity (samay) kya hai?** O(1). Ek multiplication, ek division, ek print. Brute force 101 values tak try karta hai, jo O(100) hai.

**Space complexity kya hai?** O(1): 4 chhote `int` boxes.

**Dilchasp observations.**

- Maths me `o / t × 100` aur `o × 100 / t` barabar hain. Poore numbers wale code me nahi. Order maayne rakhta hai kyunki har `/` kaatta hai.
- Yahi "pehle multiply" niyam har scaling me aata hai: discount `price * 30 / 100`, hissa `money * k / n`, temperature badlav jaise `c * 9 / 5`.
- Agar kabhi kaatne ki jagah nearest tak rounding chahiye, to bhi poore numbers me reh sakte ho: `(o * 100 + t / 2) / t`. Ye is problem ke niyam se alag niyam hai.

**Aam galtiyan.**

- `o / t * 100`, jo 0 ya 100 deta hai.
- `round(...)`, jo `2 3` par 67 deta hai.
- `int(...)` ke saath decimals, jo `29 100` par 28 deta hai.
- `87%` ya `87.4` chhapna.

> **Note:** `/` wala formula likhne se pehle poochho: "Kya yahan koi value bahut jaldi kat rahi hai?" Agar haan, to multiplications ko division ke left me le jao.

**Related problems.** `celsius-to-fahrenheit-int` ko isi pehle-multiply order me `c * 9 / 5` chahiye. `precedence-bill` dukaan ke bill me `*`, `/` aur `+` ka order practice karwata hai.

**Interview follow-up.** Agar `t` 10^9 tak aur `o` `t` tak ho sakta? Tab `o * 100` 10^11 tak pahunch sakta hai, jo `int` me fit nahi hota. Aap `o` aur product ko `long long` / `long` me rakhoge, ya order par phir sochoge. Pehle-multiply sahi hai, par hamesha check karo ki product kitna bada ho sakta hai.

**Pehle multiply, aakhir me divide, poore numbers me raho: tab `/` bilkul ek baar kaatta hai, wahin jahan niyam chahta hai.**
