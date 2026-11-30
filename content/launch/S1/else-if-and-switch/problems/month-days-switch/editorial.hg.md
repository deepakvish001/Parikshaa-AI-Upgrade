## Samasya

**1 se 12 tak ka ek mahina `m` aur 1 se 9999 tak ka ek saal `y`. Us mahine ke dinon ki ginti chhapo. February ke liye Gregorian leap rule use karo: leap year me 29 din, warna 28.**

```text
Input:  2 2000
Output: 29
```

Sirf 3 jawab hain: 31, 30, ya February wala jawab. 7 mahine 31 share karte hain, 4 mahine 30 share karte hain, aur February akela khada hai. Grouped `case` labels wala `switch` ise lagbhag diary ki table ki tarah likhta hai. Groups jaan-boojh kar fall-through use karte hain: ek ke baad ek kai labels ek hi shared kaam tak le jaate hain. Ye usi feature ki acchi taraf hai jo "gayab `break`" wala bug banata hai.

## Samasya samjho

**Input.** Ek line me 2 poore numbers `m y`. Starter ne unhe pehle se `int` variables me padh liya hai.

| Din | Mahine |
|---|---|
| 31 | 1, 3, 5, 7, 8, 10, 12 |
| 30 | 4, 6, 9, 11 |
| 28 ya 29 | 2 |

- Kya 2000 leap year hai? **Haan.** Ye 400 se divisible hai.
- Kya 1900 leap year hai? **Nahi.** Ye 100 se divisible hai par 400 se nahi.
- Kya 2024 leap year hai? **Haan.** Ye 4 se divisible hai aur 100 se nahi.
- Kya April ke liye saal maayne rakhta hai? **Nahi.** Sirf February `y` ko dekhta hai.

**Output.** Ek poora number: 28, 29, 30 ya 31.

**Process.** Ek baar nikalo ki `y` leap year hai ya nahi. Phir `m` par switch karo: mahinon ka har group apne din deta hai.

> **Note:** Leap rule ki 3 parten hain: 4 se divisible leap hai, siwaay 100 se divisible ke, siwaay 400 se divisible ke. Ek condition ki tarah: `(y % 4 == 0 && y % 100 != 0) || y % 400 == 0`.

## Hal tak pahuncho

**Udaharan 1:** `2 2000` → `29`

Kyun ye example? Ye pehla sample hai. 2000 100 se divisible hai, isliye beech wali part kehti hai "leap nahi". Par ye 400 se bhi divisible hai, isliye aakhri part kehti hai "aakhir leap hi hai". Jo code 400 wali part bhool jaata hai, wo 28 chhapta hai.

**Udaharan 2:** `11 2025` → `30`

Kyun ye example? Ye doosra sample hai. November 30 wale group me hai, aur saal maayne nahi rakhta. Ye check karta hai ki 30 wala group sahi hai.

**Udaharan 3:** `2 1900` → `28`

Kyun ye example? 1900 4 se divisible hai, isliye sirf "4 se divisible" wala rule ise leap kehta hai aur 29 chhapta hai. 100 wali part mana karti hai.

**Udaharan 4:** `8 2021` → `31`

Kyun ye example? July aur August dono me 31 din hain, aur sirf yahi 2 lagaataar mahine aise hain. Log aksar andaaza lagate hain ki mahine bas baari baari aate hain, 31, 30, 31, 30, aur August ko 30 wale group me daal dete hain. Table kuch aur kehti hai.

**Observations.**

- 12 me se 11 mahinon ke liye jawab sirf `m` par nirbhar hai.
- Isliye mukhya faisla hai "`m` kis group me hai?", aur ye bilkul tay values par faisla hai: ek perfect `switch`.
- `case 2` ke andar ek chhota ternary 29 aur 28 me se chunta hai: `leap ? 29 : 28`.
- Leap test khud parton ki ek seedhi hai, tay values nahi, isliye wo ek saadi condition hi rehta hai.

### Brute force

Sabse seedha tareeka hai ki ek calendar library ko jawab dene do. Python ka `calendar.monthrange(y, m)` apni doosri value me us mahine ke din lautata hai:

```text
READ m, y
PRINT the number of days that calendar.monthrange(y, m) reports
```

Ye bahut accha checker hai, kyunki library ko bahut logon ne likha aur test kiya hai. Par ye faislon ke baare me kuch nahi sikhata, aur kisi doosri language ke judge me shayad ye na ho. Rule khud likhne me 12 chhoti lines lagti hain.

### Optimal

```text
READ m, y
leap ← (y % 4 = 0 AND y % 100 ≠ 0) OR y % 400 = 0
SWITCH m:
    CASE 1, 3, 5, 7, 8, 10, 12: days ← 31; BREAK
    CASE 4, 6, 9, 11:           days ← 30; BREAK
    CASE 2:                     days ← leap ? 29 : 28; BREAK
PRINT days
```

C, C++, Java aur JavaScript me grouped labels ek ke baad ek likhe jaate hain: `case 1: case 3: case 5:` aur aage, phir kaam aur ek `break`. Jab `m` 3 hai, program `case 3:` par koodta hai, neeche ke khaali labels se girta hua jaata hai, `days` ko 31 karta hai, aur `break` par rukta hai. Python me classic `switch` nahi hai, isliye Python reference ek `if-elif` chain me `m in (1, 3, 5, 7, 8, 10, 12)` check karta hai, jo wahi idea hai.

**Ek galat mod: February hamesha 28.** "February me 28 din hote hain" yaad rakh kar wahin ruk jaana aasaan hai. Tab har leap year galat hai. Sample `2 2000` 28 chhapta hai.

**Ek aur galat mod: 400 ke bina leap rule.** `y % 4 == 0 && y % 100 != 0` likhna 2024 aur 1900 ko sahi sambhalta hai, par 2000 aur 1600 ko "leap nahi" kehta hai. Rule ki har part kisi wajah se hai, aur aakhri part sabse zyada chhoot jaati hai.

**Teesra galat mod: group ke baad gayab `break`.** Agar 31 wale group me `break` nahi hai, to program `days = 31;` se seedha `days = 30;` me gir jaata hai. Tab har 31 din wala mahina 30 chhapta hai. Bina code wale labels ke beech fall-through wahi hai jo tum chahte ho; kaam ke baad fall-through bug hai.

> **Note:** Fall-through sirf un labels ke beech safe hai jinka apna koi code nahi. Jab ek group apna kaam kar le, use `break` se khatam karo.

## Code likho

Submit se pehle ye check karo:

- Kya 31 wale group me bilkul 1, 3, 5, 7, 8, 10 aur 12 hain?
- Kya 30 wale group me bilkul 4, 6, 9 aur 11 hain?
- Kya har group `break` par khatam hota hai?
- Kya leap test me saari 3 parten hain, `y % 400 == 0` samet?
- Kya `||` `y % 4 == 0 && y % 100 != 0` wale bracket ke bahar hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample, `2 2000`, par dry-run karte hain.

[[visual:month-dry-run]]

| Step | m | y | leap | days |
|---|---|---|---|---|
| read | 2 | 2000 | – | – |
| leap | 2 | 2000 | true | – |
| group | 2 | 2000 | true | 29 |
| print | 2 | 2000 | true | 29 |

`y % 4 == 0` true hai, `y % 100 != 0` false hai, isliye bracket false hai. Phir `y % 400 == 0` true hai, isliye `leap` true hai. Switch `case 2` par koodta hai, aur `leap ? 29 : 28` 29 deta hai.

**Time complexity (samay) kya hai?** O(1): ek leap test aur ek jump, kisi bhi mahine aur saal ke liye. Brute force bhi O(1) hai, par wo ek library bulata hai.

**Space complexity kya hai?** O(1): 2 inputs, 1 `bool` aur 1 jawab.

**Dilchasp observations.**

- 400 saal me 97 leap years hote hain: 4 se divisible 100 saal, minus 100 se divisible 4, plus 400 se divisible 1. Isiliye Gregorian saal average me 365.2425 din lamba hai.
- Ek mashhoor trick mutthi ke knuckles ginti hai: har knuckle 31 din ka mahina hai aur knuckles ke beech ka har gap chhota mahina. July aakhri knuckle par aata hai, aur August phir se pehle knuckle se shuru hota hai, isiliye dono lambe hain.
- 3 groups saare 12 mahine dhak lete hain, isliye yahan `default` ki zaroorat nahi. Agar `m` 13 ho sakta, to error chhapne wala `default` safe chunaav hota.

**Aam galtiyan.**

- February ko hamesha 28 banana.
- Leap rule se 400 wali part chhod dena.
- 30 din wale mahine ko, aksar September ko, 31 wale group me daalna.
- Group ke baad `break` bhoolna, jisse ek group agle me gir jaata hai.
- Leap rule bina brackets ke likhna, jisse `&&` aur `||` galat tarah mil jaate hain.

> **Note:** Har group ko kam se kam ek baar test karo, February ko saare 3 tarah ke saalon me (jaise 2024, 1900 aur 2000), aur range ke sire: mahina 1, mahina 12, saal 1 aur saal 9999.

**Related problems.** `calculator-switch` aisa `switch` use karta hai jisme har `case` ko apna `break` chahiye. `next-date` is problem par banta hai: jab pata ho ki mahine me kitne din hain, to tum kisi bhi date ka agla din nikaal sakte ho.

**Interview follow-up.** Usi saal me 1 January se di gayi date tak ke din kaise ginoge? `m` se pehle ke saare mahinon ke din jodo, phir mahine ka din. `switch` ke saath tum jodne ka kaam fall-through se bhi karwa sakte ho, `m` se pehle wale mahine se shuru karke January tak girte hue. Loop ise aur aasaan karta hai, aur loops agle hain.

**Jo cases ek jawab share karte hain unhe group karo, unhe jaan-boojh kar fall-through hone do, har group ko `break` se khatam karo, aur February ko poora 3 part wala leap rule do.**
