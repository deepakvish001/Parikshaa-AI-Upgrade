## Samasya

**Ek truck fleet ne kul `d` km chalaya (1 ≤ d ≤ 10^6), average speed `s` km/h par (1 ≤ s ≤ 1000). Driving time poore minutes me chhapo, nearest minute tak round karke, jahan bilkul aadha upar round hota hai.**

```text
Input:  100 70
Output: 86
```

Exact time `d × 60 / s` minutes hai. Humara kaam ise sirf poore numbers se round karna hai. Trick ye hai ki cut se pehle divisor ka aadha jod do. Tab cut nearest poore number par girta hai, hamesha neeche wale par nahi.

## Samasya samjho

**Input.** Ek line me 2 poore numbers, `d` aur `s`. Starter ne inhe pehle hi padh liya hai.

- Kya `d` 0 ho sakta hai? **Nahi.** `d` kam se kam 1 hai.
- Kya `s` 0 ho sakta hai? **Nahi.** `s` kam se kam 1 hai, isliye hum kabhi zero se divide nahi karte.
- `d × 60 × 2 + s` kitna bada ho sakta hai? Zyada se zyada 10^6 × 120 + 1000 = 120001000. Ye `int` me bhi fit hota hai. Phir bhi starter `long long` / `long` use karta hai, overflow chapter ki safe aadat.

**Output.** Ek poora number: minutes. Ghante nahi, decimal nahi.

**Process.** Ghanton ko minutes me badlo, speed se divide karo, aur nearest poore minute tak round karo.

> **Note:** Time = distance / speed **ghante** deta hai. Ek ghante me 60 minute hote hain, isliye minutes `d / s × 60` hain. Poore number wale maths me in steps ka order bahut maayne rakhta hai. Pehle multiply, aakhir me divide.

## Hal tak pahuncho

Chalo kuch trips haath se nikaalte hain.

**Udaharan 1:** `125 50` → `150`

Kyun ye example? Ye pehla sample hai, aur jawab exact hai: 125 × 60 = 7500, aur 7500 / 50 = 150. Kuch round nahi karna. Par poore numbers me `125 / 50 × 60` 2 × 60 = 120 hai. Pehle divide karne se aadha ghanta kho jaata hai.

**Udaharan 2:** `100 70` → `86`

Kyun ye example? Ye doosra sample hai. 100 × 60 = 6000, aur 6000 / 70 = 85.71… Nearest minute 86 hai, par seedha cut 85 deta hai. Yahi jagah hai jahan rounding maayne rakhti hai.

**Udaharan 3:** `1 120` → `1`

Kyun ye example? 60 / 120 = 0.5 minute, bilkul aadha. Niyam kehta hai aadha upar round hota hai, isliye jawab 1 hai. Seedha cut 0 deta hai, aur Python ka `round(0.5)` bhi 0 deta hai.

**Udaharan 4:** `7 8` → `53`

Kyun ye example? 420 / 8 = 52.5, ek aur aadha. Ise 53 chhaapna chahiye. Python ka `round(52.5)` 52 deta hai, kyunki Python aadhe ko even number ki taraf bhejta hai.

**Observations.**

- Cut (poore number wala division) hamesha **neeche** jaata hai. Nearest tak round karne ke liye, hum value ko pehle aadha upar dhakelte hain.
- Value `60d / s` hai. Is fraction me ek minute ka aadha upar `s / 2` hai. Sab kuch poora rakhne ke liye, upar aur neeche dono ko double karo: `(120d + s) / (2s)`.
- Agar decimal hissa aadhe se kam hai, to aadha jodne par agla poora number nahi aata, isliye cut neeche hi jaata hai. Agar wo aadha ya zyada hai, to wo paar kar jaata hai, aur cut ek upar girta hai. Yahi bilkul "nearest tak round, aadha upar" hai.

> **Note:** "Divisor ka aadha jodo, phir cut" wala niyam nearest tak kisi bhi rounding me kaam karta hai. `a / b` ko round karne ke liye `(2a + b) / (2b)` likho. Jab `b` even ho, `(a + b / 2) / b` wahi cheez hai, par double wala roop har `b` ke liye chalta hai.

### Brute force

Exact fraction use karo, jaise kaagaz par. Python me `Fraction` hai, jo `60d / s` ko bina koi decimal khoye rakhta hai:

```text
exact ← fraction 60 × d / s
whole ← the whole part of exact
IF exact − whole ≥ 1/2 THEN whole ← whole + 1
PRINT whole
```

Ye bahut seedha hai aur is par bharosa karna aasaan hai. Isme `if` hai, jo agle module me aata hai, isliye hum ise sirf checker ki tarah rakhte hain.

### Optimal

```text
READ d, s
num  ← d × 60 × 2 + s
mins ← num / (2 × s)        (whole-number division)
PRINT mins
```

`100 70` ke liye: num = 12000 + 70 = 12070, aur 12070 / 140 = 86.2…, cut karke 86. `125 50` ke liye: num = 15000 + 50 = 15050, aur 15050 / 100 = 150.5, cut karke 150. Jode gaye aadhe ne exact jawab ko zyada aage nahi dhakela.

**Ek galat mod.** `d * 60 / s`. Value sahi hai, par cut hamesha neeche jaata hai: `100 70` 85 chhaapta hai.

**Ek aur galat mod.** `d / s * 60`. Division pehle chalta hai, poore numbers me, isliye ghante ka har hissa phenk diya jaata hai. `125 50` 120 chhaapta hai, aur `1 120` 0 chhaapta hai.

**Teesra galat mod.** Python me `round(d * 60 / s)`. Ye zyaadatar inputs par chalta hai, par bilkul aadhe par even number chunta hai. `7 8` 53 nahi, 52 chhaapta hai.

## Code likho

Submit se pehle ye check karo:

- Kya main `s` se divide karne se **pehle** 60 se multiply karta hoon?
- Kya maine `2 × s` se divide karne se pehle `d × 120` me `s` joda?
- Kya `100 70` 86 chhaapta hai, 85 nahi?
- Kya `1 120` 1 chhaapta hai, 0 nahi?
- Kya output bina decimal point ka poora number hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample `125 50` par dry-run karte hain.

[[visual:travel-minutes-dry-run]]

| Step | d | s | num | mins |
|---|---|---|---|---|
| read | 125 | 50 | – | – |
| scale | 125 | 50 | 15050 | – |
| divide | 125 | 50 | 15050 | 150 |

Phir 150 chhapta hai. Yahi table `100 70` ke liye try karo: num = 12070, aur 12070 / 140 cut hokar 86 banta hai.

**Time complexity (samay) kya hai?** O(1). Do multiplication, ek addition, ek division aur ek print. Brute force bhi O(1) hai, par `Fraction` andar zyada kaam karta hai.

**Space complexity kya hai?** O(1): bas 4 number boxes.

**Dilchasp observations.**

- Yahi trick ek percentage ko nearest poore tak, ek price ko nearest rupaye tak, ya seconds ko nearest minute tak round karti hai. Sirf numbers badalte hain.
- Upar aur neeche ko double karna hi odd divisor ko chalne deta hai. `s = 7` ke saath uska aadha 3.5 hai, jo poora number nahi, par `2 × 7 = 14` hai.
- Alag languages aadhe ko alag tarah round karti hain: C ka `printf("%.0f")` aur Python ka `round` even ki taraf jaate hain, JavaScript ka `Math.round` upar jaata hai. Poore number wala maths har jagah ek hi jawab deta hai.

**Aam galtiyan.**

- Multiply se pehle divide karna, jisse ghante ka hissa kho jaata hai.
- Rounding bhool jaana, jo hamesha neeche kaatta hai.
- Double wale roop ki jagah `s / 2` jodna, jo `s` odd hone par galat hai: `1 7` ke liye ye 3.5 ki jagah 3 jodta hai.
- Double par language ki apni rounding use karna, jo aadhe ko neeche bhej sakti hai.

> **Note:** Jab statement kahe "nearest tak round karo", tests me ek aadha dhoondho, jaise `1 120`. Ye wo ek case hai jahan har rounding niyam alag jawab deta hai, isliye ye tumhare formula ka sabse achha test hai.

**Related problems.** `time-zone-convert` bhi ghanton aur minutes ke beech chalta hai, din ke ghoomne ke saath. `five-digit-reverse-padded` poore numbers par `/` aur `%` ka ek aur revision hai.

**Interview follow-up.** Nearest minute tak aise kaise round karoge jahan aadha **neeche** jaaye? Aadhe se thoda kam jodo: `(120d + s − 1) / (2s)`. `− 1` bilkul aadhe ko paar karne se rokta hai, aur baaki har value pehle jaisi hi round hoti hai.

**Pehle multiply, divisor ka aadha jodo, phir cut: poore number wala maths har language me nearest minute tak ek hi tarah round karta hai.**
