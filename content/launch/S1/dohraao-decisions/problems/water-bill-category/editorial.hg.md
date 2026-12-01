## Samasya

**Mahine ka paani ka use `u` kilolitres me, 0 se 1000000 tak. 0 se 10 ke liye `LOW`, 11 se 25 ke liye `MEDIUM`, 26 se 50 ke liye `HIGH`, aur 50 se upar `VERY HIGH` chhapo.**

```text
Input:  50
Output: HIGH
```

Ye 4 slabs wali slab problem hai, bilkul bijli ke bill, marks ke grade ya tax table jaisi shakal. 4 slabs me 3 edges sahi karne hote hain, aur rungs ka order bahut maayne rakhne lagta hai. Galat disha me likhi ladder compile hoti hai, sabse chhote tests paas karti hai, aur phir bhi lagbhag har ghar ke liye galat hoti hai.

## Samasya samjho

**Input.** Ek line me 1 poora number `u`. Starter ne ise pehle se ek `int` me padh liya hai. Sabse badi value, 1000000, aaram se `int` me aa jaati hai.

Code likhne se pehle sawaal poochho:

- 10 `LOW` hai ya `MEDIUM`? Slab "0 se 10" me 10 shaamil hai, isliye 10 `LOW` hai.
- 50 `HIGH` hai ya `VERY HIGH`? Slab "26 se 50" me 50 shaamil hai, aur `VERY HIGH` "50 se upar" hai. Isliye 50 `HIGH` hai.
- Kya 0 sahi use hai? Haan. Band ghar koi paani use nahi karta, aur uske bill par `LOW` likha hota hai.
- Kya slabs ke beech koi gap hai? Nahi. 10 ke baad 11 aata hai, 25 ke baad 26, aur 50 ke baad 51.

**Output.** Ek line me shabd. `VERY HIGH` 2 shabd hain, 1 space ke saath.

**Process.** Wo slab dhoondo jisme `u` hai, aur uska shabd chhapo.

> **Note:** Jab slabs "11 se 25" ki tarah diye hon, to edge numbers usi slab ke hote hain. Wo 3 jagah likho jahan ek slab khatam hota hai aur agla shuru: 10 | 11, 25 | 26 aur 50 | 51. Tumhe jo bhi test chahiye, wo inme se kisi line ke ek taraf baitha hai.

## Hal tak pahuncho

Decision table me 4 rows hain:

| Slab | Range | Example | Output |
|---|---|---|---|
| 1 | 0 to 10 | 10 | `LOW` |
| 2 | 11 to 25 | 11 | `MEDIUM` |
| 3 | 26 to 50 | 50 | `HIGH` |
| 4 | 51 and above | 51 | `VERY HIGH` |

**Udaharan 1:** `50` → `HIGH`

Kyun ye example? Ye pehla sample hai, aur slab 3 ki aakhri value hai. Jo code upar wale slab ke liye `u >= 50` likhta hai, wo ise `VERY HIGH` me le jaata hai.

**Udaharan 2:** `11` → `MEDIUM`

Kyun ye example? Ye doosra sample hai, aur slab 2 ki pehli value hai. Jo code "11 se" ko `u > 11` padhta hai, wo 11 ko `LOW` me hi rakhta hai.

**Udaharan 3:** `40` → `HIGH`

Kyun ye example? Ye slab 3 ke beech me hai, kisi edge se door. Phir bhi galat disha me likhi ladder ise galat karti hai, jaisa hum dekhenge.

**Udaharan 4:** `0` → `LOW`

Kyun ye example? Ye sabse chhota input hai. Ye check karta hai ki aakhri `else` sach me sabse neeche wala slab cover karta hai, 0 ke saath.

**Observations.**

- Agar hum `>` se test karein, to `u > 10` jaisa check slab 2 ke liye true hai, par slabs 3 aur 4 ke liye bhi. Ye chauda hai.
- `u > 50` sirf slab 4 ke liye true hai. Ye sabse patla `>` check hai.
- Isliye `>` wali ladder ko sabse patle check se, upar se, shuru karke neeche jaana chahiye. `<=` wali ladder ko neeche se shuru karke upar jaana chahiye. Dono tarah, koi rung apne baad aane wale slabs ko nigalna nahi chahiye.

### Brute force

Table ko row by row utaaro, har slab ke dono end ke saath:

```text
READ u
IF 0 <= u AND u <= 10: PRINT "LOW"
IF 11 <= u AND u <= 25: PRINT "MEDIUM"
IF 26 <= u AND u <= 50: PRINT "HIGH"
IF u >= 51: PRINT "VERY HIGH"
```

Har check apne aap me poora hai, isliye 4 lines ka order maayne nahi rakhta. Isse ye ek surakshit checker banta hai. Par har edge 2 baar likha jaata hai, ek baar end ki tarah aur ek baar start ki tarah. Agle saal 25 ko 30 karo, doosri jagah bhool jao, aur 26 se 30 tak ke numbers ko 2 shabd milte hain ya ek bhi nahi.

### Optimal

Upar wale slab se neeche ki taraf ek ladder, har edge ke liye 1 `>` check:

```text
READ u
IF u > 50:
    ans ← "VERY HIGH"
ELSE IF u > 25:
    ans ← "HIGH"
ELSE IF u > 10:
    ans ← "MEDIUM"
ELSE:
    ans ← "LOW"
PRINT ans
```

Jab rung `u > 25` chalta hai, humein pehle se pata hai ki `u > 50` false tha. Isliye yahan `u > 25` ka matlab hai "26 se 50". Har rung ko apne slab ka upar wala end muft me milta hai, apne upar wale rung se.

**Ek galat mod: neeche se ladder.** Bahut se beginners slabs ko usi order me likhte hain jisme padhe, `LOW` se upar, par `>` checks ke saath:

```text
IF u > 10: "MEDIUM"
ELSE IF u > 25: "HIGH"
ELSE IF u > 50: "VERY HIGH"
ELSE: "LOW"
```

Ab 40 pehle `u > 10` se takraata hai, jo true hai, aur `MEDIUM` par ruk jaata hai. 50 bhi, aur 750 bhi. `HIGH` aur `VERY HIGH` wale rungs kabhi nahi chal sakte: untak pahunchne ke liye `u > 10` false hona chahiye, aur tab `u > 25` true nahi ho sakta. Compiler koi warning nahi deta. Sirf 25 se upar ka test bug dikhata hai.

> **Note:** Kisi bhi ladder ka ek jaldi test: har rung ke liye 1 aisi value dhoondo jo us tak pahunchni chahiye. Agar upar wale rungs us value ko pehle pakad lete hain, to order galat hai. Yahan 40 ko `HIGH` tak pahunchna chahiye, par `u > 10` use pehle pakad leta hai.

**Ek aur galat mod: upar `>=`.** `u >= 50` "50 se upar" ke kareeb dikhta hai, par isme 50 khud shaamil hai. "Upar" ka matlab `>` hai.

## Code likho

Submit se pehle ye check karo:

- `>` checks ke saath, kya ladder `u > 50` se shuru hokar neeche jaati hai?
- Kya 3 edge numbers bilkul 50, 25 aur 10 hain?
- Kya tum `>` use karte ho, `>=` nahi, taaki har edge neeche wale slab me rahe?
- Kya aakhri `else` `LOW` chhapta hai, 0 ko bhi cover karte hue?
- Kya `VERY HIGH` bilkul 1 space ke saath chhapta hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample, `50`, par dry-run karte hain.

[[visual:water-dry-run]]

| Step | u | rung asked | result | ans |
|---|---|---|---|---|
| read | 50 | – | – | – |
| very | 50 | `u > 50` | false | – |
| high | 50 | `u > 25` | true | HIGH |
| print | 50 | – | – | HIGH |

Sabse upar ka rung fail hota hai, kyunki 50 50 se upar nahi hai. Doosra rung true hai, isliye `HIGH` chhapta hai aur aakhri 2 rungs chhoot jaate hain.

Ab har edge ke dono taraf test karo: 10 aur 11, 25 aur 26, 50 aur 51. Phir 0 aur 1000000. Ye 8 numbers har rung aur har sign check karte hain.

**Time complexity (samay) kya hai?** O(1): zyada se zyada 3 comparisons, `u` kitna bhi bada ho. Brute force hamesha 7 comparisons karta hai, jo bhi O(1) hai.

**Space complexity kya hai?** O(1): ek number aur ek shabd.

**Dilchasp observations.**

- Neeche se upar wali ladder bhi theek hai agar tum `<=` checks use karo: `u <= 10`, warna `u <= 25`, warna `u <= 50`, warna `VERY HIGH`. Disha sign se match honi chahiye.
- 1000000 jaisi badi value sirf pehle rung ko chhooti hai. Zyadatar gharon ki values chhoti hoti hain aur wo zyada rungs se guzarti hain, par phir bhi zyada se zyada 3 checks.
- Bill par shabd ek decision hai. Bill ki rakam slab by slab rupaye jodti, jisme yahi edges chahiye.

**Aam galtiyan.**

- `>` wali ladder neeche se likhna, jisse 10 se upar ka har ghar `MEDIUM` ho jaata hai.
- Edge par `>=` likhna, jo 10, 25 ya 50 ko galat slab me le jaata hai.
- `u > 11` likhna, jo 11 ko `LOW` me chhod deta hai.
- `VERYHIGH` ya `Very High` chhapna.

> **Note:** Us ladder par bharosa mat karo jo sirf chhote tests paas karti hai. Yahan 0 se 10 tak ke inputs galat order me bhi paas ho jaate hain. Hamesha har slab me kam se kam 1 value test karo.

**Related problems.** `ac-mode-by-temp` me yahi idea 3 bands aur upar jaati `<` ladder ke saath hai. `bank-interest-tiers` phir se slabs use karta hai, har slab ke liye ek rate ke saath.

**Interview follow-up.** City ek paanchva slab jodti hai, `EXTREME`, 200 kilolitres se zyada ke liye. Tumhari `>` ladder me wo kahan jaayega? Bilkul upar, `u > 200` ki tarah, `u > 50` ke upar. Agar tum use neeche, `else` se pehle, jodoge, to wo kabhi nahi chal sakta.

**`>` checks ke saath upar wale slab se shuru karo, `<=` checks ke saath neeche wale slab se, aur har edge ke dono taraf test karo.**
