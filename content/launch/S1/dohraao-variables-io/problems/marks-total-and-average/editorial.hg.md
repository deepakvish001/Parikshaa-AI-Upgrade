## Samasya

**Ek student ke 5 marks hain, har ek 0 se 100 tak. Line 1 me total chhapo, aur line 2 me average `total / 5` bilkul 2 decimals ke saath.**

```text
Input:  78 85 62 90 71
Output: 386
        77.20
```

Ye revision problem module ke 3 tools jodta hai: ek variable me jodna, decimals ke saath divide karna, aur fixed format me chhapna. Har tool chhota hai. Galtiyan unke beech ke jodon se aati hain.

## Samasya samjho

Chalo 3 sawaal paper par answer karte hain: input, process, output.

**Input.** Ek line me 5 poore numbers. Starter ne unhe pehle se `int` variables `m1` se `m5` me padh liya hai.

- Kya ek mark 0 ho sakta hai? **Haan.** Student kisi paper me absent ho sakta hai.
- Kya har mark 100 ho sakta hai? **Haan.** Tab total 500 hai aur average `100.00`.
- Har step ki sabse badi value kya hai? Total zyada se zyada 5 × 100 = 500 hai. Ye ek `int` ke liye bahut chhota hai.

**Process.** Pehle 5 marks ko `total` me jodo. Phir `total` ko 5 se divide karo, decimals rakhte hue.

**Output.** 2 lines. Line 1 total hai, ek simple poora number jaise `386`. Line 2 average hai, point ke baad bilkul 2 digits ke saath, jaise `77.20`.

> **Note:** 5 se divide karna khaas hai. Koi bhi poora number 5 se divide karne par .0, .2, .4, .6 ya .8 par khatam hota hai. Isliye average me hamesha zyada se zyada 1 decimal digit hota hai, aur 2 decimals chhaapne me kabhi round nahi karna padta. Rounding tie ki koi chinta nahi, aur har language same text chhaapti hai.

## Hal tak pahuncho

Chalo kuch report cards haath se bharte hain.

**Example 1:** `78 85 62 90 71` → `386` aur `77.20`

Kyun ye example? Ye pehla sample hai. 78 + 85 + 62 + 90 + 71 = 386. Phir 386 / 5 = 77.2, aur 2 decimals ke saath wo `77.20` hai. Int division 77 deta, jo alag jawab hai.

**Example 2:** `45 60 52 38 70` → `265` aur `53.00`

Kyun ye example? Ye doosra sample hai, aur average ek poora number hai: 265 / 5 = 53. Hume phir bhi `53.00` chhaapna hai. Java me simple `println` `53.0` chhaapta hai, aur C++ me simple `cout` `53`. Dono galat hain.

**Example 3:** `0 0 0 0 1` → `1` aur `0.20`

Kyun ye example? Ye 0 se upar ka sabse chhota average hai. Int division ise 0 bana deta hai, aur card par `0.00` likha jaata. Asli student us gayab mark ko pakad leta.

**Example 4:** `100 100 100 100 100` → `500` aur `100.00`

Kyun ye example? Har mark apni sabse badi value par hai. Average me point se pehle 3 digits hain. Fixed format ise khud sambhaal leta hai.

**Observations.**

- Total ek poora number hai aur `int` hi rehta hai. Sirf average ko decimals chahiye.
- C++ aur Java me `total / 5` int division hai kyunki dono taraf `int` hai. Ek taraf `double` honi chahiye: `total / 5.0`.
- `double avg = total / 5;` madad **nahi** karta. Right side pehle int me nikalti hai, aur sirf kata hua result double box me jaata hai.
- Jisse divide karna hai wo papers ki ginti hai, 5. 4 type karna aasaan hai jab aap "aakhri index" sochte ho, ya 4 subject wale problem ka code copy karte ho.

> **Note:** Python 3 me `/` hamesha decimal deta hai, isliye wahan `total / 5` theek hai. JavaScript me bhi. Int division ka jaal sirf C, C++ aur Java me hai, par fixed format ka jaal har language me hai.

### Brute force

Decimals se poori tarah bacho. Hundredths me average `total × 100 / 5` hai, jo `total × 20` hai. Ye hamesha poora number hai. Isliye hum 2 decimals haath se likh sakte hain.

```text
READ m1, m2, m3, m4, m5
total ← m1 + m2 + m3 + m4 + m5
h ← total × 20
PRINT total
PRINT h / 100, then ".", then h % 100 with 2 digits
```

Pehle sample ke liye, h = 386 × 20 = 7720. Isliye hum 77, ek dot, aur 20 chhaapte hain: `77.20`. Ye exact hai, par 2 digits me dhyaan chahiye, isliye hum ise sirf checker ki tarah use karte hain.

### Optimal

```text
READ m1, m2, m3, m4, m5
total ← m1 + m2 + m3 + m4 + m5
avg ← total / 5.0
PRINT total
PRINT avg with 2 decimals
```

**Ek galat mod.** `double avg = total / 5;`. Ye safe lagta hai, kyunki box `double` hai. Par division value box me jaane se pehle hota hai, aur int me hota hai: 386 / 5 = 77. Card `77.20` ki jagah `77.00` kehta hai. Student kaagaz par 0.2 marks kho deta hai.

**Ek aur galat mod.** `avg = total / 4`. Pehle sample ke liye ye `96.50` deta hai, jo student ki kamaai se kaafi behtar result hai. Thaki aankh shayad ise maan bhi le.

**Teesra galat mod.** Sahi value ko bina fixed format ke chhapna. Java ka `println` `77.2` likhta hai, aur judge `77.20` expect karta hai.

## Code likho

Submit se pehle ye check karo:

- Kya line 1 total ko simple poore number ki tarah dikhati hai?
- Kya division `total / 5.0` hai (ya Python aur JavaScript me simple `/`)?
- Kya main 5 se divide karta hoon, jo papers ki ginti hai?
- Kya main fixed format se bilkul 2 decimals chhaapta hoon?
- Kya `45 60 52 38 70` line 2 par `53.00` chhaapta hai?

[[code-tabs]]

C++ me `setprecision` ke liye `#include <iomanip>` yaad rakho. C me, `%d` aur `%.2f` wala ek `printf` dono lines chhaap deta hai.

## Jaancho aur seekho

Chalo code ko sample `78 85 62 90 71` par dry-run karte hain.

[[visual:report-card-dry-run]]

| Step | total | avg |
|---|---|---|
| read | – | – |
| total | 386 | – |
| avg | 386 | 77.2 |

Phir program `386` aur `77.20` chhaapta hai. 5 marks waise ke waise rehte hain. Int division ke saath, aakhri row 77.2 ki jagah 77 dikhati.

**Time complexity (samay) kya hai?** O(1). 4 additions, 1 division aur 2 prints. Brute force bhi O(1) hai.

**Space complexity kya hai?** O(1): 6 `int` boxes aur 1 `double`.

**Dilchasp observations.**

- Average matlab "total, phir divide". Total ko apne variable me rakhne se aap use chhaap bhi sakte ho aur divide bhi kar sakte ho, do baar jode bina.
- Divisor tay karta hai ki exact jawab me kitne decimals honge. 5 se divide karo to zyada se zyada 1. 3 se divide karo to kabhi na khatam hone wale 3 ya 6, aur rounding maayne rakhne lagti hai.
- Poore number wala test, jaise `45 60 52 38 70`, gayab fixed format pakadne ka sabse tez tareeka hai.

**Aam galtiyan.**

- Int me `total / 5`, jo `77.00` chhaapta hai.
- 4 se, ya galat ginti se divide karna.
- `77.20` ki jagah `77.2` chhapna.
- Dono numbers ek line me chhapna, jabki card ko 2 lines chahiye.

> **Note:** Jab jawab me decimals hon, 2 case test karo: ek jahan jawab poora number ho, aur ek jahan na ho. Saath me ye int division ka jaal aur fixed format ka jaal, dono pakad lete hain.

**Related problems.** `tea-stall-day-total` bhi pehli value chhaapta hai aur phir usi se bani doosri. `cricket-run-rate` runs ko overs se divide karke 2 decimals chhaapta hai, jahan rounding sach me hoti hai.

**Interview follow-up.** Agar school har paper ka maximum alag rakhe, jaise 100, 100, 80, 80 aur 50? Tab simple average fair nahi hai. Aap uski jagah percentage nikaaloge: total ko maximums ke sum se divide karke, 100 se multiply. Isse rounding wapas aa jaati hai, aur aapko ties ke baare me sochna padega.

**Total me jodo, sahi ginti se decimals ke saath divide karo, aur fixed format me chhapo.**
