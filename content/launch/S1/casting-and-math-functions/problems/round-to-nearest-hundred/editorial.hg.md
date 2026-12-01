## Samasya

**Sakshi ke paas `n` rupaye ki rakam hai (0 ≤ n ≤ 10^9). Use nearest 100 tak round karke chhapo, jahan bilkul 50 par khatam hone wali rakam upar jaati hai. Sirf poore numbers use karo.**

```text
Input:  2750
Output: 2800
```

Lesson ne poore numbers se nearest tak rounding dikhayi thi: step ka aadha jodo, phir kaato. Yahan step 100 hai, isliye hum 50 jodte hain, 100 se divide karte hain, aur wapas 100 se multiply karte hain.

## Samasya samjho

**Input.** Ek line me 1 poora number, `n`. Starter ne ise pehle hi `int` me padh liya hai.

- Kya `n` 0 ho sakta hai? **Haan.** 0 round hokar 0 hi rehta hai.
- Kya `n` 50 se kam ho sakta hai? **Haan.** 49 100 ke bajaye 0 ke zyada kareeb hai, isliye wo 0 banta hai.
- Bilkul 50 ka kya? Wo 0 aur 100 se barabar door hai. Niyam kehta hai wo **upar** jaata hai, 100 par.
- Numbers kitne bade ho sakte hain? `n + 50` zyada se zyada 1000000050 hai, aur sabse bada `int` 2147483647 hai. Isliye `int` kaafi hai.

**Output.** Ek poora number, 100 ka multiple.

**Process.** `n` ke aakhri 2 digits dekho. Agar wo 0 se 49 hain, to unhe hata kar 00 likho. Agar 50 se 99 hain, to agle sau par jao. Humein ye bina `if` ke karna hai, jo humne abhi nahi seekha.

> **Note:** 100 se poore number wala division aakhri 2 digits phenk deta hai. `2750 / 100` 27 hai, aur `27 * 100` 2700 hai. Ye hamesha **neeche** round karta hai. Nearest tak round karne ke liye, hum pehle number ko aadha step upar khiskate hain.

## Hal tak pahuncho

Chalo kuch rakam haath se try karte hain.

**Udaharan 1:** `1234` → `1200`

Kyun ye example? Ye pehla sample hai. Aakhri 2 digits 34 hain, jo 50 se kam hai, isliye hum neeche jaate hain. Formula se: (1234 + 50) / 100 = 1284 / 100 = 12, aur 12 × 100 = 1200.

**Udaharan 2:** `2750` → `2800`

Kyun ye example? Ye doosra sample hai, aur ye tie hai. 2750 2700 aur 2800 ke bilkul beech me hai. Niyam kehta hai upar jao. Formula deta hai (2750 + 50) / 100 = 2800 / 100 = 28, aur 28 × 100 = 2800.

**Udaharan 3:** `49` → `0`

Kyun ye example? Rakam 100 se chhoti hai, aur tie se thodi neeche hai. (49 + 50) / 100 = 99 / 100 = 0. Kuch nahi bachta, isliye jawab 0 hai.

**Udaharan 4:** `999999950` → `1000000000`

Kyun ye example? Ye upar ke paas ek tie hai. Jawab sabse badi allowed value hai, 10^9. Andar ka sum 1000000000 hai, jo abhi bhi `int` me fit hota hai.

**Observations.**

- Sirf aakhri 2 digits direction tay karte hain. Baaki number bas saath chalta hai.
- 50 jodne se aakhri 2 digits 50 se 99 badal kar 100 se 149 ban jaate hain. Isse sau wale digit me 1 carry hota hai. Digits 0 se 49 badal kar 50 se 99 bante hain, jo kuch carry nahi karte.
- Kaatne ke baad 100 se multiply karna 2 zero wapas laga deta hai.
- Jawab kabhi 10^9 se zyada nahi hota, kyunki `n` zyada se zyada 10^9 hai aur 10^9 khud 100 ka multiple hai.

### Brute force

`n` ke aas paas ke 2 sau dhoondho aur jo kareeb ho use chuno.

```text
lower ← n − (n % 100)
upper ← lower + 100
IF n − lower < upper − n: PRINT lower
ELSE: PRINT upper
```

Tie par 2 doori barabar hoti hain, isliye ye `upper` chunta hai, jo niyam chahta hai. Isme `if` chahiye, jo S1 me baad me aata hai. Ye achha checker hai kyunki ye "nearest" ka matlab shabd ba shabd follow karta hai.

### Optimal

```text
READ n
shifted  ← n + 50
hundreds ← shifted / 100      (whole-number division)
rounded  ← hundreds × 100
PRINT rounded
```

Ek line me: `(n + 50) / 100 * 100`. Kyunki `/` aur `*` ek hi level par hain, wo left se right chalte hain, isliye kaatna multiplication se pehle hota hai. Yahan ye order zaroori hai: kaatna hi aakhri 2 digits hatata hai.

**Ek galat mod.** `n / 100 * 100`. Ye rounding jaisa dikhta hai, par sirf kaatta hai. 1234 1200 deta hai, jo kismat se sahi hai. 2750 2700 deta hai, jo galat hai.

**Ek aur galat mod.** `(n + 49) / 100 * 100`. Ye bilkul 50 ko chhod kar har ending par chalta hai. 2750 par ye 2799 / 100 = 27 deta hai, yaani 2700. Tie neeche jaata hai, par niyam kehta hai upar. Step ka aadha, 50, jodna hi tie ko upar bhejta hai.

**Teesra galat mod.** `(n + 99) / 100 * 100`. Ye pichhli problem ki ceil trick hai, aur ye hamesha upar round karti hai. 1234 par ye 1300 deti hai, par 1234 1200 ke kahin zyada kareeb hai.

> **Note:** Nearest step `s` tak rounding ka shape har baar ek jaisa hai: `(n + s / 2) / s * s`. Nearest 10 ke liye 5 jodo. Nearest 1000 ke liye 500 jodo. Upar ke liye `s − 1`, nearest ke liye `s / 2`, neeche ke liye 0.

## Code likho

Submit se pehle ye check karo:

- Kya main 50 jodta hoon, 49 ya 99 nahi?
- Kya main poore number wala division use karta hoon (Python me `//`, JavaScript me `Math.floor`)?
- Kya main 100 se multiply division ke **baad** karta hoon, pehle nahi?
- Kya `2750` 2800 deta hai aur `1234` 1200?
- Kya `0` 0 deta hai aur `49` 0?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `1234` par dry-run karte hain.

[[visual:hundred-round-dry-run]]

| Step | n | shifted | hundreds | rounded |
|---|---|---|---|---|
| read | 1234 | – | – | – |
| shift | 1234 | 1284 | – | – |
| cut | 1234 | 1284 | 12 | – |
| back | 1234 | 1284 | 12 | 1200 |

Phir `1200` chhapta hai. Yahi table `2750` ke liye banao: shifted 2800 hai, hundreds 28 hai, aur rounded 2800 hai. Extra 50 agle sau me carry karne ke liye bilkul kaafi tha.

**Time complexity (samay) kya hai?** O(1). Ek jod, ek division, ek multiplication aur ek print. Brute force bhi O(1) hai, par use `if` chahiye.

**Space complexity kya hai?** O(1): kuch `int` boxes.

**Dilchasp observations.**

- Dukaan, bill aur reports hamesha aise round karte hain: nearest rupaye tak, nearest 10 kg tak, nearest lakh tak.
- Agar galti se `(n + 50) * 100 / 100` likh do, to wapas `n + 50` milega, kyunki kaatna kabhi hota hi nahi. Order maayne rakhta hai.
- Negative rakam ko round karna alag kahani hai, kyunki negative numbers ka poore number wala division alag languages me alag chalta hai. Yahan `n` kabhi negative nahi hai.

**Aam galtiyan.**

- `n / 100 * 100`, jo hamesha neeche round karta hai.
- `(n + 49) / 100 * 100`, jo tie ko neeche bhejta hai.
- `(n + 99) / 100 * 100`, jo hamesha upar round karta hai.
- `hundreds` (28) chhapna aur wapas 100 se multiply karna bhool jaana.

> **Note:** Kisi bhi rounding niyam ke liye tie ke aas paas ki 3 endings test karo: 49, 50 aur 51. Yahan inhe 0, 100 aur 100 dena chahiye.

**Related problems.** `packets-needed-ceil` wahi "jodo, phir kaato" shape use karta hai, par upar round karne ke liye `k − 1` jodta hai. `percentage-two-decimals` ek decimal value ko 2 decimals ke saath chhaapte waqt round karta hai.

**Interview follow-up.** Agar tie ka niyam "even sau par jao" hota, yaani 2750 2800 par jaata par 2650 2600 par? Ise banker's rounding kehte hain. Aapko dekhna hoga ki sau wala digit even hai ya nahi, jisme `if` ya `%` ka chatur use chahiye. `if` seekhne ke baad ise likh kar dekho.

**Poore numbers se nearest step tak round karna ho to step ka aadha jodo, division se kaato, aur wapas multiply karo.**
