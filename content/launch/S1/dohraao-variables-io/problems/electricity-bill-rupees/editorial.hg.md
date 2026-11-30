## Samasya

**Meter `p` se `c` tak gaya (0 ≤ p ≤ c ≤ 10^12), aur ek unit `q` paise ki hai (1 ≤ q ≤ 2000). Bill ko rupees, ek dot, aur bilkul 2 digits ke paise ki tarah chhapo.**

```text
Input:  4520 4655 650
Output: 877.50
```

Paisa wo jagah hai jahan poore numbers chamakte hain. Bill paise ki exact ginti hai, isliye humein kabhi decimal nahi chahiye. Hum kul paise nikaalte hain, `/` aur `%` se rupees aur paise me baantte hain, aur jab paise 10 se kam hon to aage zero ke saath chhaapte hain. Baaki saavdhani sirf size ki hai: total 2·10^15 tak ja sakta hai.

## Samasya samjho

**Input.** Ek line me 3 poore numbers: `p`, `c` aur `q`. Starter ne inhe pehle hi 64-bit variables me padh liya hai.

- Kya `p` `c` ke barabar ho sakta hai? **Haan.** Koi unit kharch nahi hui, aur bill `0.00` hai.
- Kya paise wala hissa 0 se 9 ho sakta hai? **Haan.** 5005 paise matlab 50 rupees aur 5 paise, likha jaata hai `50.05`.
- Total kitna bada hai? Zyada se zyada 10^12 units × 2000 paise = 2·10^15. Ise `long long` (C, C++) ya `long` (Java) chahiye. JavaScript ka `Number` lagbhag 9·10^15 tak exact hai, isliye safe hai.

**Output.** Ek line, jaise `877.50`. Dot ke baad wale hisse me hamesha 2 digits.

**Process.** Units, phir kul paise, phir rupees aur paise, phir padding ke saath print.

> **Note:** 100 paise ka 1 rupaya hota hai, isliye `t / 100` rupees hain aur `t % 100` paise. Ye bore aur khule grams, ya overs aur balls wali hi `/` aur `%` jodi hai. Sirf group ka size badalta hai: yahan 100.

## Hal tak pahuncho

Chalo kuch bill haath se likhte hain.

**Udaharan 1:** `4520 4655 650` → `877.50`

Kyun ye example? Ye pehla sample hai. 4655 − 4520 = 135 units, aur 135 × 650 = 87750 paise. 87750 / 100 = 877 aur 87750 % 100 = 50, isliye `877.50`. Paise me pehle se 2 digits hain, isliye padding dikhti nahi.

**Udaharan 2:** `9870 9877 715` → `50.05`

Kyun ye example? Ye doosra sample hai. 7 units × 715 = 5005 paise, yaani 50 rupees aur 5 paise. 5 ko waise hi chhapne se `50.5` aata hai, jise padhne wala 50 rupees aur 50 paise samajhta hai. Aage ka zero paisa badal deta hai.

**Udaharan 3:** `5 5 2000` → `0.00`

Kyun ye example? Koi unit hi nahi. Rupees 0 hain aur paise 0, aur dono phir bhi chhapne hain: `0`, ek dot, aur `00`.

**Udaharan 4:** `0 1000000000000 2000` → `20000000000000.00`

Kyun ye example? Sabse bada bill, 2·10^15 paise. `int` total iske bahut pehle toot jaata. Ye type ko jaanchta hai, formula ko nahi.

**Observations.**

- Rupees me kai digits ho sakte hain, isliye unhe waise hi chhaapte hain, bina width ke.
- Paise 0 se 99 hain, isliye unhe bilkul 2 ki width chahiye, `0` se bhari.
- Har step poora number hai, isliye bill exact hai. Kahin bhi rounding nahi hoti.

> **Note:** Har language ka zeros bharne ka apna tareeka hai: C aur Java me `%02d` (C me `long long` ke liye `%02lld`), C++ me `setw(2) << setfill('0')`, Python me `f"{x:02d}"`, aur JavaScript me `String(x).padStart(2, "0")`. `0` ka matlab "zeros se bharo", aur `2` width hai.

### Brute force

Total ko text ki tarah lo. `t` ko digits me likho, left me zeros jodo jab tak kam se kam 3 digits na hon, aur aakhri 2 se pehle dot lagao.

```text
s <- digits of (c - p) * q
s <- s filled with "0" on the left to at least 3 digits
PRINT s without its last 2 digits, ".", the last 2 digits
```

5005 ke liye ye `50` aur `05` hai, isliye `50.05`. 7 ke liye ye `007` hai, isliye `0.07`. Ye main tareeke ko check karne ka saavdhan tareeka hai, par ise string tools chahiye jo main tareeke ko nahi chahiye.

### Optimal

```text
READ p, c, q             (64-bit)
units <- c - p
t     <- units * q
PRINT t / 100, ".", t % 100 with 2 digits
```

Ek subtraction, ek product, ek division aur ek remainder.

**Ek galat mod.** Padding nahi: `t / 100 + "." + t % 100`. Ye `877.50` ke liye sahi hai, par 5005 paise ke liye `50.5` chhaapta hai, aur 7 paise ke liye `0.7`. Dono asli bill se zyada paise jaise dikhte hain.

**Ek aur galat mod.** Total ke liye `int`: `int t = (c - p) * q;`. Product 64 bits me nikalta hai, par phir use 32 bits me thoonsa jaata hai. `0 3000000 1000` ke liye asli total 3000000000 paise hai, par `int` uska sirf ek hissa rakhta hai aur bill negative aata hai.

**Aur `double` ka kya?** `%.2f` se chhapa `t / 100.0` bhi yahan sahi text deta hai, kyunki asli value me sirf 2 decimals hain aur `double` uske kaafi paas hai. Par poore number wala tareeka design se hi exact hai, aur har language me ek jaisa chalta hai.

## Code likho

Submit se pehle ye check karo:

- Kya total `t` 64-bit (`long long` ya `long`) hai?
- Kya rupees `t / 100` aur paise `t % 100` hain?
- Kya paise width 2 ke saath, `0` se bhar kar chhapte hain?
- Kya `9870 9877 715` `50.05` chhaapta hai?
- Kya `5 5 2000` `0.00` chhaapta hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `4520 4655 650` par dry-run karte hain.

[[visual:electricity-bill-dry-run]]

| Step | units | t | rupees | paise |
|---|---|---|---|---|
| units | 135 | – | – | – |
| paise | 135 | 87750 | – | – |
| split | 135 | 87750 | 877 | 50 |

Phir `877.50` chhapta hai. Check karo: 877 × 100 + 50 = 87750, wahi total.

**Time complexity (samay) kya hai?** O(1). Poore number wale steps ki ek fixed ginti. Brute force O(D) hai, jahan D digits ki ginti hai, zyada se zyada 16. Space O(1) hai.

**Dilchasp observations.**

- Bank aur dukaanein paisa sabse chhoti unit, paise, me isi wajah se rakhte hain: poore numbers kabhi round nahi hote.
- C++ me `setfill('0')` stream ke baaki hisse ke liye laga rehta hai. Yahan paise ke baad hum kuch nahi chhaapte, isliye nuksaan nahi, par lambe program me ye chaunka sakta hai.
- Padding ka niyam wahi hai jo `04:05` jaise clock time ke liye chahiye, jo agla problem hai, `time-zone-convert`.

**Aam galtiyan.**

- Padding nahi, jo 5005 paise ke liye `50.5` chhaapta hai.
- `int` total, jo 2147483647 paise ke upar toot jaata hai.
- C me `long long` ke liye `%d`, ya `%02lld` ki jagah `%02d`.
- `₹` sign ya `Rs` shabd chhapna, jo output nahi maangta.

> **Note:** Kisi bhi "dot ya colon wale 2 hisse" output ke liye, aisa case test karo jahan doosra hissa ek digit ka ho, jaise `50.05`. Gayab pad pakadne ka ye sabse aasaan tareeka hai.

**Related problems.** `cricket-run-rate` asli division se 2 decimals chhaapta hai, aur uska brute force is problem ki tarah hundredths me kaam karta hai. `time-zone-convert` ghante aur minute ke liye yahi zero padding use karta hai.

**Interview follow-up.** Agar station har mahine `f` paise ka fixed meter rent bhi deta hai, aur bill ko nearest rupee tak round karna ho? `t` me `f` jodo, phir poore numbers se round karo: `(t + 50) / 100` rupees. Ye `cricket-run-rate` ke brute force wala hi "divide se pehle aadha jodo" idea hai.

**Paise ko 64-bit type me paise me hi rakho, `/ 100` aur `% 100` se baanto, aur paise hamesha 2 digits me chhapo.**
