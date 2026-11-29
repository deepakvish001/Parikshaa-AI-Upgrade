## Samasya

**Ek umar `age` (1 se 100), ek din `d` (1 = Monday se 7 = Sunday) aur show ka ghanta `h` (9 se 23). Chitra Talkies ka ticket price chhapo: pehle price rules unke order me, phir late-show discount.**

```text
Input:  65 7 22
Output: 90
```

Is problem me 2 alag faisle hain. Pehla 4 groups me se ek base price chunta hai, aur har insaan par bilkul 1 group fit hota hai: ye else-if ladder hai. Doosra late-show discount hai, jo sab par lagta hai. Ye paanchva rung nahi hai. Ye ek saadha `if` hai jo ladder ke **baad** aata hai. In 2 shakalon ko mila dena hi asli jaal hai.

## Samasya samjho

**Input.** Ek line me 3 poore numbers `age d h`. Starter ne unhe pehle se `int` variables me padh liya hai.

- Kaun si umar bachche hain? Jo 12 se **kam** hain, yaani 1 se 11. Yahan 12 saal ka bachcha nahi gina jaata.
- Kaun si umar seniors hain? 60 **ya zyada**, yaani 60 se 100. 60 saal wala senior hai.
- Kaun se din weekend hain? Sirf 6 (Saturday) aur 7 (Sunday).
- Kaun se shows late hain? Jo ghanta 22 **ya baad** me shuru hon, yaani 22 aur 23.

**Output.** Ek poora number: rupees me price.

**Process.** Ladder se base price nikaalo: bachcha 100, senior 120, baaki log weekend par 200 aur weekday par 150. Phir, agar `h >= 22`, to 30 kam karo.

> **Note:** Har limit wala shabd dheere padho: "12 se kam" hai `age < 12`, aur "60 ya zyada" hai `age >= 60`. Band ke edge par galat sign bilkul 1 umar ka price badalta hai, aur sirf usi umar ka test use pakadta hai.

## Hal tak pahuncho

Chalo kuch tickets ka price haath se nikaalte hain, jaise Mahesh counter par karte hain.

**Udaharan 1:** `65 7 22` → `90`

Kyun ye example? Ye pehla sample hai. 65, 12 se kam nahi, par 60 ya zyada hai, isliye base 120 hai. Sunday hai, par senior rung pehle hi chal chuka, isliye weekend price se farak nahi padta. Show 22 par shuru hota hai, isliye 120 - 30 = 90.

**Udaharan 2:** `30 2 15` → `150`

Kyun ye example? Ye doosra sample hai. 30 na bachchon ke band me hai na seniors ke, aur Tuesday weekday hai, isliye base 150 hai. Show 15 par hai, isliye koi discount nahi.

**Udaharan 3:** `8 6 22` → `70`

Kyun ye example? Saturday raat ko ek bachcha. Bachche wala rung weekend wale rung se pehle aana chahiye, isliye base 100 hai, 200 nahi. Discount bachchon par bhi lagta hai: 100 - 30 = 70.

**Udaharan 4:** `60 3 21` → `120`

Kyun ye example? 60 bilkul senior wale edge par baitha hai. `age > 60` ke saath code is insaan ko adult maanta hai aur 150 chhapta hai. 21 wala show late nahi, kyunki sirf 22 aur 23 late hain.

**Observations.**

- Ladder order me ho to 4 groups kabhi overlap nahi karte: bachche wala rung 1 se 11 tak ki umar leta hai, senior wala 60 se 100, aur sirf 12 se 59 tak ki umar weekend wale sawaal tak pahunchti hai.
- Aakhri 2 groups me sirf din ka farak hai, isliye ternary 1 line me unme se chun leta hai: `(d == 6 || d == 7) ? 200 : 150`.
- Discount group par bilkul depend nahi karta, isliye use ladder ke bahar hona chahiye.

### Brute force

Bina ladder ke karo. Har group ke liye alag true/false fact banao, taaki bilkul 1 group fact true ho, aur prices jod do:

```text
READ age, d, h
child   ← age < 12
senior  ← age >= 60 AND NOT child
adult   ← NOT child AND NOT senior
weekend ← d is 6 or 7
price ← 100*child + 120*senior + 200*(adult AND weekend) + 150*(adult AND NOT weekend)
IF h >= 22: price ← price - 30
PRINT price
```

Yahan true 1 gina jaata hai aur false 0, isliye 4 me se 3 terms 0 hain. Ye chalta hai, aur achha check hai, par har fact ko "upar wale groups nahi" wala hissa haath se dohrana padta hai. Ladder humare liye yahi kaam muft me karti hai.

### Optimal

```text
READ age, d, h
IF age < 12:        price ← 100
ELSE IF age >= 60:  price ← 120
ELSE:               price ← (d is 6 or 7) ? 200 : 150
IF h >= 22:         price ← price - 30
PRINT price
```

Senior wala rung maan sakta hai ki insaan bachcha nahi. Aakhri `else` maan sakta hai ki insaan na bachcha hai na senior. Discount ek naya, alag `if` hai, isliye wo har group ke liye chalta hai.

**Ek galat mod: weekend wala rung pehle.** Weekend price sabse bada number hai, isliye kuch code pehle din ke baare me poochhta hai. Tab har bachcha aur har senior Saturday aur Sunday ko 200 deta hai. Sample `65 7 22` 90 ki jagah 170 chhapta hai.

**Ek aur galat mod: discount adult branch ke andar.** Agar `h >= 22` wala check aakhri `else` ke andar likha ho, to sirf adults ko milta hai. Tab sample `65 7 22` 120 chhapta hai.

**Teesra galat mod: `age > 60`.** Ye "60 se upar" jaisa padhta hai, par rule "60 ya zyada" hai. Tab 60 saal wala 120 ki jagah 150 deta hai.

> **Note:** Ladder 1 cheez chunti hai. Jo rule sab par lagta hai, jaise discount, tax ya rounding step, wo ladder ke baad apne alag `if` me jaata hai.

## Code likho

Submit se pehle ye check karo:

- Kya bachche wala rung `age < 12` hai, `<` aur 12 ke saath?
- Kya senior wala rung `age >= 60` hai, `>=` ke saath?
- Kya bachche aur senior wale rungs din ke kisi bhi sawaal se pehle aate hain?
- Kya weekend test `d == 6 || d == 7` hai, `||` ke saath?
- Kya late-show wala `if` ladder ke bahar, uske closing brace ke baad hai?
- Kya wo `h >= 22` hai, aur kya wo bilkul 30 kam karta hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample, `65 7 22`, par dry-run karte hain.

[[visual:ticket-dry-run]]

| Step | age | d | h | price |
|---|---|---|---|---|
| read | 65 | 7 | 22 | – |
| base | 65 | 7 | 22 | 120 |
| late | 65 | 7 | 22 | 90 |

Phir 90 chhapta hai. Bachche wala rung false tha, senior wala rung true tha, aur ladder wahin ruk gayi. Din 7 ko kabhi dekha hi nahi gaya. Ladder ke baad alag `if` ne `h` = 22 dekha aur 30 kam kiye.

**Time complexity (samay) kya hai?** O(1): ladder me zyada se zyada 4 comparisons aur discount ke liye 1, kisi bhi insaan ke liye. Brute force bhi O(1) hai.

**Space complexity kya hai?** O(1): 3 numbers aur price.

**Dilchasp observations.**

- Sirf 100 × 7 × 15 = 10500 inputs ho sakte hain. Ek program pal bhar me sabko brute force ke saath test kar sakta hai, aur ladder check karne ka ye ek mazboot tareeka hai.
- Sabse sasta ticket 100 - 30 = 70 hai, late show me bachche ke liye. Sabse mehenga 200 hai, 22 se pehle ke weekend show me adult ke liye.
- Ternary yahan achha chalta hai kyunki wo sirf 2 saadhi values me se chunta hai. 3 ya zyada choices ke liye ladder behtar padhti hai.

**Aam galtiyan.**

- Bachche aur senior wale rungs se pehle weekend poochhna.
- Discount ko 1 branch ke andar rakhna, jisse kuch groups ko nahi milta.
- `age >= 60` ki jagah `age > 60`.
- `age < 12` ki jagah `age <= 12`.
- `h > 22`, jo 22 wale show ko discount nahi deta.

> **Note:** Umar ke bands wali ladder ke liye har edge ke dono taraf test karo: 11 aur 12, 59 aur 60. Saath me 1 late aur 1 early show, aur adult ke liye 1 weekday aur 1 weekend din jodo.

**Related problems.** `quadratic-roots-kind` 1 number ke sign par ladder hai, jahan beech wale case ko apna rung chahiye. `next-date` grouped cases wala `switch` use karta hai, jo hafte ke dinon jaisi exact values me se chunne ka doosra tareeka hai.

**Interview follow-up.** Agar cinema ek rule jode "ID wale students weekdays par 130 dete hain" to? Ek input flag jodo, aur khud se poochho ki naya rung kahan jaayega. Agar bachche aur senior wale sasta hain to ye unke baad aana chahiye, aur saadhe weekday price se pehle. Har naya rule order ka ek sawaal hai.

**Ladder ko 1 base price chunne do, tang groups pehle, aur sab par lagne wale rules uske baad alag `if` blocks me rakho.**
