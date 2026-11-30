## Samasya

**Ek customer mahine me `g` GB data use karta hai (0 ≤ g ≤ 10000). Plan `LITE` 10 GB tak 199 ka hai, phir har extra GB 20 ka. Plan `PLUS` 25 GB tak 299 ka hai, phir har extra GB 15 ka. Plan `MAX` seedha 499 ka hai. Sabse sasta plan aur uska bill chhapo; tie pehle wale plan ko jaata hai.**

```text
Input:  12
Output: LITE 239
```

Ye poore decisions chapter ka revision problem hai. Isme har bill ke andar ek condition chahiye (kya koi extra data hai?), 3 numbers ko compare karne ka saaf tareeka chahiye, aur ek saaf tie rule. Har tukda chhota hai. Khatra unhe aapas me ulajhane me hai.

## Samasya samjho

**Input.** Ek poora number `g`. Starter ne ise pehle hi ek `int` me padh liya hai.

- Kya `g` 0 ho sakta hai? **Haan.** Tab koi extra nahi deta, aur bills 199, 299 aur 499 hain.
- Kya `g` bilkul 10 ya bilkul 25 ho sakta hai? **Haan.** "10 GB tak" me 10 shaamil hai, isliye `g = 10` par `LITE` ka bill abhi bhi 199 hai.
- Kya `g` bahut bada ho sakta hai? Ye 10000 tak jaata hai. Tab `LITE` ka bill 199 + 9990 × 20 = 200,000 hai. Ye aaraam se `int` me aa jaata hai.

**Output.** Ek line: capitals me plan ka naam, ek space, aur bill. Jaise `PLUS 374`.

**Process.** 3 bills nikaalo. Sabse chhota dhoondo. Agar 2 bills barabar aur sabse chhote hon, to list me jo plan pehle aata hai wo chhapo.

> **Note:** Sirf free hisse ke **baad** wale GB ka charge lagta hai. `LITE` par 12 GB me pehle 10 free hain aur 2 charged: 199 + 2 × 20 = 239, na ki 199 + 12 × 20.

## Hal tak pahuncho

Chalo pehle kuch bills haath se nikaalte hain aur dekhte hain kahan kaunsa plan jeetta hai.

**Udaharan 1:** `12` → `LITE 239`

Kyun ye example? Ye pehla sample hai. `LITE` apna free hissa 2 GB se paar kar chuka hai, isliye bill 199 + 2 × 20 = 239 hai. `PLUS` abhi bhi 12 GB cover karta hai, isliye 299. `MAX` 499 hai. Sabse chhota 239 hai. Ye example free hissa bhi test karta hai: agar tum saare 12 GB ka charge lagao, to `LITE` 439 dikhta hai, aur tum galti se `PLUS` chun loge.

**Udaharan 2:** `30` → `PLUS 374`

Kyun ye example? Ye doosra sample hai. `LITE` ab bahut mehenga hai: 199 + 20 × 20 = 599. `PLUS` 5 extra GB charge karta hai: 299 + 5 × 15 = 374. `MAX` 499 hai. To `PLUS` jeetta hai, bhale hi 30 GB uske free 25 GB se zyada hai. Jo customer "wo plan jiska free data mujhe cover kare" chunta hai, wo `MAX` lega aur 125 rupaye zyada dega.

**Udaharan 3:** `15` → `LITE 299`

Kyun ye example? Ye tie hai. `LITE` ka bill 199 + 5 × 20 = 299 hai, aur `PLUS` ka bhi 299. Dono sabse kam hain. Niyam kehta hai pehla plan jeetta hai, isliye hum `LITE 299` chhaapte hain. Jo code compare karte waqt `<=` use karta hai wo `PLUS 299` chhapega.

**Udaharan 4:** `39` → `MAX 499`

Kyun ye example? `PLUS` ka bill 299 + 14 × 15 = 509 hai, jo ab 499 se upar hai. `g = 38` par ye 494 tha, abhi bhi neeche. To 39 GB se aage `MAX` hamesha jeetta hai.

Yahan 3 bills ki ek chhoti table hai. Ye dikhati hai ki har bill kaise badhta hai.

| g | LITE | PLUS | MAX | Answer |
|---|---|---|---|---|
| 10 | 199 | 299 | 499 | LITE 199 |
| 15 | 299 | 299 | 499 | LITE 299 |
| 16 | 319 | 299 | 499 | PLUS 299 |
| 38 | 759 | 494 | 499 | PLUS 494 |
| 39 | 779 | 509 | 499 | MAX 499 |

**Observations.**

- Har bill ke 2 roop hain: free limit ke neeche ek fixed number, uske upar fixed number aur har extra GB ki price. Ye bilkul ek `if-else` hai, ya ek ternary.
- Charged GB `LITE` ke liye `g − 10` aur `PLUS` ke liye `g − 25` hain, aur sirf tab jab wo number positive ho.
- Chunne ke liye ek "ab tak ka best" rakho. `LITE` se shuru karo. Baad wale plan par sirf tab jao jab uska bill **strictly** kam ho. Tab tie tumhe kabhi nahi hilata, aur pehla plan bana rehta hai.

### Brute force

Har bill ko bijli ke meter ki tarah banao jo har GB par ek baar tick karta hai. Fixed price se shuru karo. GB number 1, 2, 3, … se `g` tak, price sirf tab jodo jab wo GB free hisse ke baad ho. Ye har plan ke liye karo, phir plans ko order me dekho aur pehla sabse kam wala rakho.

```text
FOR each plan (name, fixed, free, price) in order LITE, PLUS, MAX:
    bill ← fixed
    FOR gb FROM 1 TO g:
        IF gb > free THEN bill ← bill + price
    IF best is empty OR bill < best THEN best ← (name, bill)
PRINT best
```

Ye dheema hai, lagbhag 3 × g steps, aur isme agle chapter ke loops hain. Par isse kabhi formula `g − free` ki zaroorat nahi padti, isliye ye formula ka achha alag check hai.

### Optimal

```text
READ g
lite ← IF g > 10 THEN 199 + 20 × (g − 10) ELSE 199
plus ← IF g > 25 THEN 299 + 15 × (g − 25) ELSE 299
full ← 499
name ← "LITE", cost ← lite
IF plus < cost THEN name ← "PLUS", cost ← plus
IF full < cost THEN name ← "MAX",  cost ← full
PRINT name, cost
```

Dhyaan do ki 2 comparisons saade `if` blocks hain, `else-if` ladder nahi. Dono ko chalna hai: `PLUS` aage nikal jaaye tab bhi `MAX` ko apna mauka milta hai.

**Ek galat mod: free GB ka charge.** `g > 10` par `lite = 199 + 20 × g` likhna saare GB charge karta hai. `12` ke liye bill 239 ki jagah 439 ban jaata hai, aur program `PLUS 299` chhaapta hai. Hamesha pehle free hissa ghatao.

**Ek aur galat mod: comparison me `<=`.** Ye bekhatar lagta hai, par tie par ye best ko baad wale plan par le jaata hai. `15` ke liye program `PLUS 299` chhaapta hai. Tie rule tay karta hai ki `<` lena hai ya `<=`, isliye chunne se pehle use padho.

**Teesra galat mod: free data se chunna.** Ek `else-if` ladder jaise "`g ≤ 10` → `LITE`, `g ≤ 25` → `PLUS`, warna `MAX`" samajhdaar lagti hai, par wo paise ko kabhi dekhti hi nahi. `12` ke liye wo `PLUS 299` kehti hai jabki `LITE` 239 ka hai. `30` ke liye wo `MAX 499` kehti hai jabki `PLUS` 374 ka hai.

> **Note:** Jab tie rule ke saath kai values me se sabse chhoti chunni ho, to strict `<` wala "ab tak ka best" pehli value rakhta hai, aur `<=` aakhri. Type karne se pehle tay karo ki problem kaunsi chahta hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya har bill fixed price hai jab `g` free limit tak ho?
- Kya tum limit ke upar sirf `g − 10` ya `g − 25` GB charge karte ho?
- Kya tum `LITE` ko best maan kar shuru karte ho?
- Kya dono baad wale plans ke liye strict `<` hai?
- Kya 2 comparisons alag `if` blocks hain, taaki dono chalen?
- Kya `15` par `LITE 299`, aur `39` par `MAX 499` chhapta hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample, `12`, par code ka dry run karte hain.

[[visual:data-plan-dry-run]]

| Step | g | lite | plus | name | cost |
|---|---|---|---|---|---|
| read | 12 | – | – | – | – |
| lite | 12 | 239 | – | – | – |
| plus | 12 | 239 | 299 | – | – |
| start | 12 | 239 | 299 | LITE | 239 |

`299 < 239` false hai aur `499 < 239` false hai, isliye kuch nahi badalta, aur `LITE 239` chhapta hai.

**Time complexity (samay) kya hai?** O(1): 2 chhote formulas aur 2 comparisons, kisi bhi `g` ke liye. Brute force O(g) hai, zyada se zyada lagbhag 30,000 steps.

**Space complexity kya hai?** O(1): kuch `int` dabbe aur ek naam.

**Dilchasp observations.**

- Jawab sirf 2 jagah badalta hai: `g = 16` par `LITE` se `PLUS`, aur `g = 39` par `PLUS` se `MAX`. To poora problem asal me 3 ranges hai. Par wo points haath se nikaalna galti ka kaam hai, aur bills nikaalna safe hai.
- Agar shop 4th plan jod de, to "ab tak ka best" code ko bas ek aur `if` chahiye. Ranges wali ladder ke saare cut points phir se nikaalne padenge.

**Aam galtiyan.**

- Free GB ka bhi charge lagana.
- `<=` use karna, jisse tie baad wale plan ko chala jaata hai.
- Doosre comparison ke liye `else if` likhna, jisse `PLUS` jeetne ke baad `MAX` kabhi check nahi hota.
- Plan ko bill ki jagah uske free data se chunna.
- Sirf naam ya sirf bill chhapna.

> **Note:** Har free limit ke bilkul kinaare test karo: `LITE` ke liye `g = 10` aur `11`, `PLUS` ke liye `25` aur `26`, aur `15` par tie. Bill wale problems ke zyaadatar bugs inhi lines par rehte hain.

**Related problems.** `time-gap-minutes` bhi decide karne se pehle ek value 2 roop me nikaalta hai. `hand-game-winner` cases ki ek chhoti table se result chunta hai, wahan bhi barabar wale case ke liye dhyaan se niyam hai.

**Interview follow-up.** Agar customer ulta bill ki limit de, maan lo 400 rupaye, aur poochhe ki sabse zyada kitna data mil sakta hai? Har plan ke liye bill ≤ 400 wala sabse bada `g` nikaalo: `LITE` ke liye 10 + (400 − 199) / 20 = 20 GB, `PLUS` ke liye 25 + (400 − 299) / 15 = 31 GB, aur `MAX` budget se upar hai. Wahi 2 roop aate hain, bas ulte ghoom kar.

**Sirf free hisse ke baad wale GB charge karo, pehle plan se ab tak ka best rakho, aur sirf strictly kam bill par badlo taaki tie pehle wale plan ke paas rahe.**
