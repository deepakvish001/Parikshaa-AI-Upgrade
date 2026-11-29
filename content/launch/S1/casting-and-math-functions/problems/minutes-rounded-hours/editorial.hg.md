## Samasya

**`m` minutes (0 se 10^9) diye hain. Time ko ghanton me, sabse paas ke poore ghante tak round karke chhapo. Bilkul 30 bache minutes upar round hote hain. Sirf poore numbers wale operations use karo.**

```text
Input:  150
Output: 3
```

Lesson ne 3 poore number wale tools diye the: floor `a / b`, ceil `(a + b − 1) / b` aur nearest `(a + b / 2) / b`. Ye ek jaise dikhte hain, aur ye problem sahi wala chunne aur use baaki do se na milaane ke baare me hai.

## Samasya samjho

**Input.** Ek line me 1 poora number `m`. Starter ne ise pehle hi `int` variable me padh liya hai.

- Kya `m` 0 ho sakta hai? **Haan.** Tab jawab 0 hai.
- Kya `m` 30 se kam ho sakta hai? **Haan.** Tab ye neeche 0 ghante par round hota hai.
- `m + 30` kitna bada ho sakta hai? Zyada se zyada 1000000030. `int` ki limit 2147483647 hai, isliye ye fit hota hai.
- Kya `m` negative ho sakta hai? **Nahi.** Isliye seedha "aadha jodo, phir kaato" niyam yahan safe hai.

**Output.** Ek poora number, round kiye hue ghante.

**Process.** `m` ko poore ghanton aur bache minutes me todo: 150 matlab 2 ghante aur 30 minute. Bache minutes 0 se 59 hote hain. Agar wo 30 ya zyada hain, to hum ek ghanta upar jaate hain. Agar 29 ya kam hain, to wahin rehte hain. Ghadi par ye hai "kaunsa ghante ka nishaan zyada paas hai", aur bilkul beech wala upar jaata hai.

> **Note:** Floor, ceil aur nearest me sirf ye farak hai ki kaatne se pehle aap kya jodte ho. Floor 0 jodta hai. Ceil `b − 1` jodta hai, isliye koi bhi extra minute upar jaata hai. Nearest `b / 2` jodta hai, isliye sirf 30 ya zyada bache minutes upar jaate hain.

## Hal tak pahuncho

Chalo kuch totals haath se try karte hain.

**Udaharan 1:** `135` → `2`

Kyun ye example? Ye pehla sample hai. 135 matlab 2 ghante aur 15 minute. 15 30 se kam hai, isliye hum 2 par rehte hain. Formula se: 135 + 30 = 165, aur 165 / 60 = 2 (ye 2.75 ko 2 kaat deta hai).

**Udaharan 2:** `150` → `3`

Kyun ye example? Ye doosra sample hai, aur ye bilkul beech wala hai. 150 + 30 = 180, aur 180 / 60 = 3. Yahi test sahi rounding ko lagbhag-sahi rounding se alag karta hai. `m / 60` 2 deta hai. `(m + 29) / 60` 179 / 60 = 2 deta hai. Python ka `round(2.5)` 2 deta hai.

**Udaharan 3:** `29` aur `30`

Kyun ye example? Ye pehli seema ke dono taraf hain. 29 + 30 = 59, aur 59 / 60 = 0. 30 + 30 = 60, aur 60 / 60 = 1. Ek minute zyada jawab badal deta hai, bilkul 30 par, jaisa report chahti hai.

**Udaharan 4:** `1000000000` → `16666667`

Kyun ye example? Ye sabse bada input hai. 10^9 minutes matlab 16666666 ghante aur 40 minute, isliye ye upar round hota hai. 10^9 + 30 = 1000000030 `int` me fit hota hai, isliye `long long` ki zaroorat nahi. Kuch jodne ke baad size hamesha check karo.

**Observations.**

- 30 jodne se har wo total jisme 30 se 59 bache minutes hain, agle ghante ke nishaan ke paar chala jaata hai. 0 se 29 bache minutes wala total kabhi paar nahi jaata.
- Isliye 30 jodne ke baad ek floor division hi rounding kar deta hai.
- Jab `m` poore ghanton ka ho, to 3 niyam milte hain: 60, 120, 180 floor, ceil aur nearest teeno se wahi jawab dete hain.
- Wahi jawab likhne ka ek aur tareeka: `m / 60 + (m % 60) / 30`. Doosra hissa 1 hai jab bache minutes 30 se 59 hon, aur warna 0.

### Brute force

Definition ko exact fractions ke saath use karo. "Round half up" matlab: ek aadha jodo, phir neeche round karo. Python ka `Fraction` ise exact rakhta hai:

```text
x ← exact fraction m / 60
PRINT floor(x + 1/2)
```

150 ke liye ye 5/2 + 1/2 = 3 hai, aur floor 3 hai. Ye saaf sahi hai, isliye achha checker hai. Par C, C++ aur Java me fractions built in nahi hain, aur ye seedhe idea ko chhupa deta hai.

### Optimal

```text
READ m
shifted ← m + 30
h       ← shifted / 60      (whole-number division)
PRINT h
```

Ek line me: `(m + 30) / 60`. Python me `//` likho. JavaScript me `/` fraction rakhta hai, isliye `Math.floor((m + 30) / 60)` use karo.

**Ek galat mod.** `m / 60`. Ye pehla sample pass kar leta hai aur `150` ke liye 2 deta hai. Ye floor hai: sirf poore ghante. Report ne nearest maanga tha.

**Ek aur galat mod.** `(m + 29) / 60`. Ye ceil trick `(a + b − 1) / b` se "ek kam" utha leta hai aur 30 ki jagah 29 use karta hai. Par isse bilkul 30 bache minutes neeche chale jaate hain: `150` 2 deta hai. Nearest ka niyam `+ b / 2` hai, yaani `+ 30`.

**Ek chupa hua galat mod.** Python ka `round(m / 60)`. Ye decimals le aata hai, aur Python ka `round` bilkul aadhe ko **even** number ki taraf bhejta hai. To `round(2.5)` 2 hai, `round(4.5)` 4 hai aur `round(0.5)` 0 hai. Report ko 3, 5 aur 1 chahiye. Is niyam ko banker's rounding kehte hain, aur humari report ko ye nahi chahiye.

> **Note:** Bilkul beech wali value, yahan 30 par khatam hone wali, hamesha jaan-boojhkar check karo. Rounding ke bugs wahin rehte hain, aur kahin nahi.

## Code likho

Submit se pehle ye check karo:

- Kya main 30 jodta hoon, 29 nahi aur 59 nahi?
- Kya main 60 se ek baar, poore number wale division se, divide karta hoon?
- Kya main `round` aur decimals se bachta hoon?
- Kya `m + 30` mere type me fit hota hai? (Haan: zyada se zyada 1000000030.)
- Kya maine `29` (0), `30` (1), `150` (3) aur `0` (0) test kiya?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `135` par dry-run karte hain.

[[visual:solar-hours-dry-run]]

| Step | m | shifted | h |
|---|---|---|---|
| read | 135 | – | – |
| shift | 135 | 165 | – |
| divide | 135 | 165 | 2 |

Phir `2` chhapta hai. Kaagaz par `150` ke liye dohraao: `shifted` 180 hai, aur `h` 3 hai. Farak sirf 15 minute ka hai, aur usne seema paar kar di.

**Time complexity (samay) kya hai?** O(1). Ek addition, ek division, ek print. Brute force bhi O(1) hai.

**Space complexity kya hai?** O(1): 3 chhote `int` boxes.

**Dilchasp observations.**

- Yahi shape kisi bhi unit ke liye chalta hai: nearest hundred `(x + 50) / 100` hai, nearest dozen `(x + 6) / 12` hai. Unit ka aadha jodo, phir kaato.
- Jab unit odd ho, jaise 7 din, to "aadha" 3.5 hai. Tab `(x + 7 / 2) / 7` 3 jodta hai, isliye 4 bache din upar round hote hain aur 3 neeche. Beech wale ke saath kya karna hai, ye jaan-boojhkar tay karo.
- Negative values ke liye "aadha jodo, phir kaato" ko pichhli problem wala asli floor chahiye, seedha `/` nahi.

**Aam galtiyan.**

- Nearest ki jagah `m / 60` (floor) ya `(m + 59) / 60` (ceil) use karna.
- `(m + 29) / 60` likhna, jo bilkul 30 minute ko neeche bhejta hai.
- Python `round` use karna, jo aadhe ko even number ki taraf bhejta hai.
- `3` ki jagah `3 hours` chhapna.

> **Note:** Kisi bhi language me `round` use karne se pehle check karo ki wo bilkul aadhe ke saath kya karta hai. C++ `round(2.5)` 3 hai, Java `Math.round(2.5)` 3 hai, par Python `round(2.5)` 2 hai. Integer formula har language me ek jaisa hai.

**Related problems.** `floor-division-negatives` dikhata hai ki zero se neeche "jodo, phir kaato" me dhyan kyun chahiye. `round-to-nearest-hundred` 100 ke saath yahi "unit ka aadha jodo" niyam use karta hai.

**Interview follow-up.** Agar `m` 2.1·10^9 tak ho sakta? Tab `m` abhi bhi `int` me fit hota hai, par `m + 30` 2147483647 paar kar sakta hai. Aap `m` ko `long long` / `long` me padhoge, ya overflow-free roop `m / 60 + (m % 60) / 30` use karoge, jo `m` me kabhi kuch nahi jodta.

**Nearest matlab "unit ka aadha jodo, phir ek baar kaato": `(m + 30) / 60`, aur hamesha bilkul beech wali value test karo.**
