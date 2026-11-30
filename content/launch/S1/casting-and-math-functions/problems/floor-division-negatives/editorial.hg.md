## Samasya

**`a` (−10^9 se 10^9) aur `b` (1 se 10^9) diye hain. `a / b` ka asli floor chhapo: hamesha neeche round karo, chhote number ki taraf, tab bhi jab `a` negative ho. Sirf poore numbers wale operations use karo.**

```text
Input:  -7 2
Output: -4
```

Lesson me "floor bas `a / b` hai" ke saath ek chupi shart thi: **positive numbers ke liye**. Ye problem wo shart hata deti hai. Negative `a` ke saath C, C++ aur Java ka `/` floor se alag jawab deta hai, aur humein ise bina `if` ke theek karna hai.

## Samasya samjho

**Input.** Ek line me 2 poore numbers `a` aur `b`. Starter ne inhe pehle hi `int` variables me padh liya hai.

- Kya `a` negative ho sakta hai? **Haan**, test ke start se pehle ka koi bhi time.
- Kya `a` 0 ho sakta hai? **Haan.** Wo start ka pal hai, slot 0.
- Kya `b` negative ya 0 ho sakta hai? **Nahi.** `b` kam se kam 1 hai, isliye hum kabhi zero se divide nahi karte.
- Kya kuch `int` paar karta hai? Ye hum neeche dhyan se check karenge, kyunki humara formula remainder me `b` jodta hai.

**Output.** Ek poora number, slot, negative ho to minus sign ke saath.

**Process.** Ek number line banao jisme har `b` seconds par nishaan ho: …, −2b, −b, 0, b, 2b, … Har slot ek nishaan se shuru hota hai aur agle nishaan se theek pehle khatam. `a` ka slot wo nishaan hai jo `a` par ya uske **left** me hai, `b` se divide kiya hua. "Left me" yahan sabse zaroori shabd hai. Negative `a` ke liye left matlab zero se aur door.

> **Note:** C, C++, Java aur JavaScript (`Math.trunc` ke saath) division ko **zero ki taraf** kaatte hain. Positive numbers ke liye zero ki taraf aur neeche ek hi disha hai. Negative numbers ke liye ye ulti hain: −3.5 zero ki taraf −3 hai, par neeche −4.

## Hal tak pahuncho

Chalo kuch times haath se jagah par rakhte hain.

**Udaharan 1:** `-7 2` → `-4`

Kyun ye example? Ye pehla sample hai. Nishaan −8, −6, −4, … hain. −7 par ya uske left wala nishaan −8 hai, aur −8 / 2 = −4. Seedha C++ `-7 / 2` −3 deta hai, jo −6 se shuru hone wala slot hai. Time −7 usme nahi hai.

**Udaharan 2:** `-12 4` → `-3`

Kyun ye example? Ye doosra sample hai. −12 bilkul ek nishaan par hai. −12 par ya uske left wala nishaan khud −12 hai, isliye slot −12 / 4 = −3 hai. Koi bhi "fix" jo hamesha ek aur ghatata hai, yahan −4 deta. Exact multiples par hi laaparwah fixes toot-te hain.

**Udaharan 3:** `-4 3` → `-2`

Kyun ye example? Nishaan −6, −3, 0 hain. −4 −6 aur −3 ke beech hai, isliye uska nishaan −6 hai aur slot −2 hai. Seedha `-4 / 3` −1 deta hai. `(-4 - 1) / 3` bhi, jo −5 / 3 = −1 hai. Ek chhota test dono galat ideas pakad leta hai.

**Udaharan 4:** `6 3` → `2`

Kyun ye example? Ek positive exact multiple. Seedha `6 / 3` pehle se sahi hai. "Pehle 1 ghatao" wala idea 5 / 3 = 1 deta hai, jo galat hai. Jo bhi formula hum chunein, wo positive `a` par bhi chalna chahiye.

**Observations.**

- Floor aur seedha `/` tab milte hain jab `a ≥ 0`, aur tab bhi jab `a` `b` ka exact multiple ho.
- Ye sirf tab alag hote hain jab `a` negative ho aur multiple na ho. Tab floor bilkul 1 kam hota hai.
- Agar humein "left wala nishaan", `a − r`, pata ho, to use bina kisi rounding ke divide kar sakte hain, kyunki wo `b` ka exact multiple hai.
- To asli kaam `r` dhoondhna hai, nishaan se `a` tak ki doori. Ye doori hamesha 0 aur `b − 1` ke beech hoti hai.

### Brute force

Definition ko exact fractions ke saath use karo. Python ka `Fraction(a, b)` `a / b` ko bina decimals ke rakhta hai, aur `math.floor` hamesha neeche round karta hai:

```text
x ← exact fraction a / b
PRINT floor(x)
```

Ye chhota hai aur saaf sahi hai, isliye achha checker hai. Par isko fractions library chahiye, aur C, C++ aur Java me aisi koi built in nahi hai. Humein seedha `%` aur `/` chahiye.

### Optimal

C, C++, Java aur JavaScript me remainder `a % b` ka sign `a` jaisa hota hai. To `-7 % 2` −1 hai, 1 nahi. Negative `a` ke liye ye −1 se −(b − 1) me hota hai, aur warna 0 se `b − 1` me. `b` jodo aur phir `% b` lo:

```text
READ a, b
r ← (a % b + b) % b      (now 0 ≤ r ≤ b − 1)
q ← (a − r) / b          (a − r is an exact multiple of b)
PRINT q
```

`-7 2` ke liye: `-7 % 2` −1 hai, plus 2 se 1, `% 2` se 1. To `r` = 1, aur (−7 − 1) / 2 = −8 / 2 = −4. `7 2` ke liye: `7 % 2` 1 hai, plus 2 se 3, `% 2` se 1, aur (7 − 1) / 2 = 3. Wahi 2 lines zero ke dono taraf chalti hain, bina `if` ke.

**Kya ye `int` me safe hai?** `a % b + b` `2b` se kam hai, isliye zyada se zyada 2·10^9 − 1 = 1999999999. `int` ki limit 2147483647 hai, to ye fit hota hai, par bas thode se. `a − r` kam se kam −10^9 − (10^9 − 1) hai, jo bhi fit hota hai.

**Har language.** Java me `Math.floorDiv(a, b)` aur `Math.floorMod(a, b)` use karo. Ye bilkul yahi karte hain. C++ me aisa koi function nahi, isliye 2 lines likho. Python me `a // b` pehle se neeche round karta hai aur positive `b` ke liye `a % b` pehle se non-negative hai, isliye wahan formula wahi jawab deta hai. JavaScript me `/` fraction rakhta hai, par `a - r` exact multiple hai, isliye result poora number aata hai.

**Ek galat mod.** Seedha `a / b`. Ye har positive test pass karta hai, aur har exact multiple bhi, jaise doosra sample. Ye sirf negative non-multiples par fail hota hai, jaise `-7 2`. Isiliye ise miss karna itna aasaan hai.

**Ek aur galat mod.** Negatives ke jaldi wale fix ki tarah `(a - 1) / b`. Ye kuch cases kismat se theek kar deta hai, jaise `-7 2`. Ye `6 3` tod deta hai, jo 1 ban jaata hai, aur `-4 3`, jo −1 hi rehta hai.

> **Note:** Jo "fix" aapne sirf toote hue example par test kiya, wo abhi fix nahi hai. Use ek positive number aur ek exact multiple par bhi test karo.

## Code likho

Submit se pehle ye check karo:

- Kya main remainder ko `(a % b + b) % b` se non-negative banata hoon?
- Kya main `a - r` ko divide karta hoon, `a` ko nahi?
- Java me kya main `Math.floorDiv` (ya wahi formula) use kar raha hoon?
- Kya maine `-7 2` (−4), `-12 4` (−3), `6 3` (2) aur `0 7` (0) test kiya?
- Kya jawab apne minus sign ke saath chhapta hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `-7 2` par dry-run karte hain.

[[visual:prayagraj-slot-dry-run]]

| Step | a | b | r | q |
|---|---|---|---|---|
| read | -7 | 2 | – | – |
| rem | -7 | 2 | 1 | – |
| floor | -7 | 2 | 1 | -4 |

Phir `-4` chhapta hai. Ab kaagaz par `-12 4` try karo: `-12 % 4` 0 hai, plus 4 se 4, `% 4` se 0. To `r` = 0 aur jawab −12 / 4 = −3 hai. Doosra `% b` hi exact multiples ko sahi rakhta hai.

**Time complexity (samay) kya hai?** O(1). Do `%`, ek addition, ek subtraction, ek `/`. Is size ke numbers ke liye brute force bhi O(1) hai.

**Space complexity kya hai?** O(1): 4 chhote `int` boxes.

**Dilchasp observations.**

- Doosre `% b` ke bina, exact multiple ko `r = b` milta aur jawab 1 chhota aata.
- Yahan `r` "maths wala" remainder hai, hamesha 0 se `b − 1`. Ye wahi hai jo ghadi karti hai: minute se 7 second pehle second 53 hai, second −7 nahi.
- Negative numbers ke ceil me bhi yahi jaal hai. `(a + b − 1) / b` sirf `a ≥ 0` ke liye safe hai.

**Aam galtiyan.**

- `a / b` par bharosa karna kyunki wo doosra sample pass kar gaya.
- Har input ke liye `(a - 1) / b` ya `a / b - 1` likhna.
- Python me `int(a / b)` use karna, jo C++ ki tarah zero ki taraf kaatta hai. Python ka `//` asli floor hai.
- Sochna ki C++ me `-7 % 2` 1 hai. Ye −1 hai.

> **Note:** Negative numbers par `/` ya `%` par bharosa karne se pehle poochho ki aap kis language me ho. C, C++, Java aur JavaScript zero ki taraf kaatte hain; Python neeche round karta hai.

**Related problems.** `temperature-change-abs` ek aur problem hai jahan zero se neeche ki values ek roz ke shabd ka matlab badal deti hain. `tiles-for-floor-ceil` positive sizes par ceil division use karta hai, jahan `(a + b − 1) / b` safe hai.

**Interview follow-up.** Agar `b` bhi negative ho sakta? Tab remainder wali trick me dhyan chahiye, kyunki `(a % b + b) % b` ab 0 aur `b − 1` ke beech nahi rehta. Java ka `Math.floorDiv` tab bhi chalta hai. C++ me aap pehle `a` aur `b` dono ke sign palat kar `b` ko positive banaoge, jisse `a / b` nahi badalta.

**Negative numbers ke liye "zero ki taraf" aur "neeche" ulti dishaayein hain: pehle remainder ko non-negative banao, phir exact multiple ko divide karo.**
