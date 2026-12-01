## Samasya

**Tumhe ek poora number `n` milta hai (1 ≤ n ≤ 1000000). 1 − 2 + 3 − 4 + … ± n chhapo: odd numbers jodo aur even numbers ghatao. Ek `for` loop aur ek sign use karo jo har round palatta hai.**

```text
Input:  5
Output: 3
```

Ye ek running total hai, thode twist ke saath. Normal sum me har number joda jaata hai. Yahan numbers baari baari aate hain: plus, minus, plus, minus. Ek chhota variable `sign` yaad rakhta hai ki kiski baari hai. Ye 1 ya −1 hota hai, aur har round ke baad palat jaata hai.

## Samasya samjho

**Input.** Ek poora number `n`, moves ki ginti. Starter ne ise pehle hi padh liya hai.

- Kya `n` 1 ho sakta hai? **Haan.** Tab Anbu sirf pehla move karta hai, 1 step aage, aur jawab 1 hai.
- Kya jawab negative ho sakta hai? **Haan.** `n = 2` par ye 1 − 2 = −1 hai, yaani Anbu start se 1 step peeche rukta hai.
- Jawab kitna bada ho sakta hai? `n = 1000000` par ye −500000 hai. Jawab hamesha −500000 aur 500000 ke beech rehta hai.

**Output.** Ek poora number: `n` moves ke baad Anbu ki jagah. Positive matlab start se aage, negative matlab peeche. Jawab negative ho to minus sign chhapo.

**Process.** `total` ko 0 aur `sign` ko 1 se shuru karo. `i` ko 1 se `n` tak: `total` me `sign × i` jodo, phir `sign` palto.

> **Note:** Yahan jawab `int` me aa jaata hai, par `total` 1000000 tak numbers ka sum hai. Hum ise 64-bit `long long` (Java me `long`) me rakhte hain. Isme kuch kharcha nahi, aur yahi aadat tab bachati hai jab sum sach me bada ho.

## Hal tak pahuncho

Chalo kuch moves haath se chal kar dekhte hain.

**Udaharan 1:** `5` → `3`

Kyun ye example? Ye pehla sample hai. Moves 1 − 2 + 3 − 4 + 5 hain. Step by step total 1, −1, 2, −2, 3 hota hai. Aakhri move odd hai, isliye plus hai, aur jawab 3 hai.

**Udaharan 2:** `6` → `-3`

Kyun ye example? Ye doosra sample hai. Ek aur move, 6 steps peeche, 3 ko −3 tak le jaata hai. Jawab negative hai, isliye program ko minus sign chhapna hai. Ye ye bhi dikhata hai ki aakhri sign is baat par tika hai ki `n` odd hai ya even.

**Udaharan 3:** `4` → `-2`

Kyun ye example? Ye "har 2 moves par palto" wali galti pakadta hai. Agar sign sirf har 2nd move ke baad palte, to sum 1 + 2 − 3 − 4 = −4 banta hai. Sahi sum 1 − 2 + 3 − 4 = −2 hai.

**Udaharan 4:** `1` → `1`

Kyun ye example? Ye sabse chhota input hai. Loop ek baar chalta hai. Agar galti se `sign` −1 se shuru ho, to program −1 chhapta hai. Asal me galat shuruat har jawab ulta kar deti hai: `5` par ye −3 chhapega.

Yahan Udaharan 1 ka trace hai.

| i | sign used | total after | sign next |
|---|---|---|---|
| 1 | 1 | 1 | -1 |
| 2 | -1 | -1 | 1 |
| 3 | 1 | 2 | -1 |
| 4 | -1 | -2 | 1 |
| 5 | 1 | 3 | -1 |

**Observations.**

- Moves ko jodiyon me dekho: (1 − 2), (3 − 4), (5 − 6). Har jodi −1 hai. Isliye even `n` ke liye jawab −`n` / 2 hai. `n = 6` ke liye ye −3 hai.
- Odd `n` ke liye, `n − 1` ka even jawab lo aur `n` jodo. `n = 5` ke liye: −2 + 5 = 3. Isse (`n` + 1) / 2 milta hai.
- Ye formulas tumhare loop ka badhiya check hain. Ye khud loop nahi hain, aur ye problem loop maangta hai.

### Brute force

Sabse seedha tareeka `sign` variable use hi nahi karta. Har round me ye poochta hai: ye move odd hai ya even? Odd move joda jaata hai, even move ghataya jaata hai.

```text
READ n
position ← 0
FOR move FROM 1 TO n:
    IF move mod 2 = 1 THEN position ← position + move
    ELSE position ← position − move
PRINT position
```

Ye utna hi tez hai, par har round me ek remainder aur ek decision karta hai. Ye sign wale idea ka achha, alag check hai.

### Optimal

```text
READ n
total ← 0
sign ← 1
FOR i FROM 1 TO n:
    total ← total + sign × i
    sign ← −sign
PRINT total
```

Palat `sign ← −sign` 1 ko −1 aur −1 ko wapas 1 banata hai. Ye har round me ek baar chalta hai, jodne ke baad. Isliye round 1 +1 use karta hai, round 2 −1, round 3 +1, aur aage aise hi.

**Ek galat mod: `sign` −1 se shuru.** Tab move 1 minus ban jaata hai, aur har term ka sign galat hota hai. Program jawab ka bilkul ulta chhapta hai: `5` par −3, `6` par 3. Pehla move aage hai, isliye `sign` 1 se shuru hona chahiye.

**Ek aur galat mod: har 2 moves par palatna.** Kuch log palat ko `if (i % 2 == 0)` ke andar likh dete hain. Tab sign lagatar 2 moves tak same rehta hai: 1 + 2 − 3 − 4 + 5 + 6. `4` par ye −2 ki jagah −4 chhapta hai. Palat har round me hona chahiye, bina kisi condition ke.

**Teesra galat mod: jodne se pehle palatna.** Agar tum `sign = -sign` loop body ki pehli line me likhte ho, to round 1 hi −1 use karta hai. Ye wahi galti hai jo −1 se shuru karna, bas chhupi hui. Pehle jodo, phir palto.

> **Note:** Loop ke andar 2 lines ka order matter karta hai. "Sign use karo, phir palto" se +1, −1, +1 milta hai. "Palto, phir use karo" se −1, +1, −1 milta hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya `total` 0 se aur `sign` 1 se shuru hota hai?
- Kya loop `i` = 1, 2, …, `n` ke liye chalta hai, bilkul `n` rounds?
- Kya palat se pehle `sign × i` joda jaata hai?
- Kya palat har round me hota hai, bina `if` ke?
- Kya `total` `long long` (Java `long`) hai, aur C me `%lld` se chhapta hai?
- Kya `5` 3 chhapta hai, aur `6` −3?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample, `5`, par code ka dry run karte hain.

[[visual:alternating-sum-dry-run]]

| Step | i | sign | total |
|---|---|---|---|
| start | – | 1 | 0 |
| round 1 | 1 | 1 | 1 |
| round 2 | 2 | -1 | -1 |
| round 5 | 5 | 1 | 3 |

5 rounds ke baad `total` 3 hai, aur 3 chhapa jaata hai.

**Time complexity (samay) kya hai?** O(n): har round me ek jod aur ek palat. `n = 1000000` ke liye ye das lakh chhote steps hain, Python me bhi ek second se kaafi kam.

**Space complexity kya hai?** O(1): `total`, `sign` aur `i`.

**Dilchasp observations.**

- Palatne wala sign beete hue kal ki ek chhoti yaad hai. Ise pata hai ki pichhla round plus tha ya minus, bina kisi `if` ke.
- Kisi bhi jawab ko jodi wale niyam se check kar sakte ho: even `n` se −`n` / 2, odd `n` se (`n` + 1) / 2. `n = 1000000` ke liye jawab −500000 hai.

**Aam galtiyan.**

- `sign` ko −1 se shuru karna.
- `if` ke andar palatna, jisse sign sirf har 2 rounds me badalta hai.
- Jodne se pehle palatna.
- Loop `i = 0` se shuru karna. Ye pehle 0 jodta hai, jo bekaar lagta hai, par phir aage ka har sign galat hota hai, kyunki palat ek baar pehle hi chal chuka hai.
- Even `n` ke output me minus sign bhool jaana.

> **Note:** Ek odd aur ek even `n` dono test karo, jaise `5` aur `6`. Unke jawabon ke sign alag hain, isliye dono milkar sign ki zyadatar galtiyan pakad lete hain.

**Related problems.** `power-mod-loop` bhi round by round jawab banata hai, wahan product se, yahan sum se. `running-total-print` bhi total rakhta hai, par use sirf end me nahi, har round ke baad chhapta hai.

**Interview follow-up.** Kya tum `n` 10^18 tak bina loop ke jawab de sakte ho? Haan, jodi wale niyam se: agar `n` even hai to −`n` / 2 chhapo, warna (`n` + 1) / 2. Ek `if` arabon arab rounds ki jagah le leta hai. Tab jawab ko `long long` chahiye, kyunki ye 5 × 10^17 tak ja sakta hai.

**Ek total aur ek sign rakho, har round me pehle `sign × i` jodo aur phir sign palto, taaki moves plus, minus, plus, minus chalein.**
