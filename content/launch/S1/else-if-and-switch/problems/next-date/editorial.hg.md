## Samasya

**Ek asli date `d m y`, jisme `y` 1 se 9999 tak hai aur kabhi 31 December 9999 nahi. Agle din ki date `d m y` ki tarah chhapo.**

```text
Input:  31 12 2025
Output: 1 1 2026
```

Zyaadatar dinon me jawab aasaan hai: din me 1 jodo. Hunar baaki dinon me hai, yaani har month ke aakhri din me. Koi din aakhri hai ya nahi, ye jaanne ke liye humein month ki length chahiye. Grouped cases wala `switch` ye length saaf tareeke se deta hai, kyunki months 3 groups me bant jaate hain. Uske baad ek chhota `if-else` din ko aage badhata hai, aur sirf 31 December par saal badalta hai.

## Samasya samjho

**Input.** Ek line me 3 poore numbers `d m y`. Starter ne unhe pehle se `int` variables me padh liya hai.

- Kya date hamesha asli hai? **Haan.** Humein kabhi `31 4` ya `29 2 2023` nahi milta, isliye use check karne ki zaroorat nahi.
- Kya saal badal sakta hai? **Haan**, par sirf 31 December ke baad.
- 31 December 9999 kyun nahi? Uska agla din saal 10000 me hai, jo allowed saalon ke bahar hai.
- Kaun se saal leap years hain? Jo 4 se divide hon aur 100 se nahi, ya jo 400 se divide hon. Leap year me February me 29 din hote hain.

**Output.** Ek line par 3 numbers, beech me single space, jaise `1 1 2026`. Aage koi zero nahi.

**Process.** `max_day` nikaalo, yaani month `m` me dinon ki ginti. Agar `d`, `max_day` se chhota hai, to `d` me 1 jodo. Warna `d` ko 1 karo aur agle month par jao. Agar month 12 tha, to agla month agle saal ka 1 hai.

> **Note:** Sirf 1 sawaal lagbhag sab kuch tay karta hai: "kya aaj apne month ka aakhri din hai?" Pehle `max_day` nikaalo, baaki bas ek chhota `if-else` hai.

## Hal tak pahuncho

Chalo register ke kuch panne haath se palatte hain, jaise Basant aadhi raat ko karta hai.

**Udaharan 1:** `31 12 2025` → `1 1 2026`

Kyun ye example? Ye pehla sample hai, aur akela aisa date hai jisme saare 3 numbers badalte hain. December ke liye khaas case ke bina code `1 13 2025` chhapta hai, aisa month jo exist hi nahi karta.

**Udaharan 2:** `28 2 2024` → `29 2 2024`

Kyun ye example? Ye doosra sample hai. 2024 leap year hai, isliye February me 29 din hain aur 28 aakhri din nahi. Jo code February ko hamesha 28 din deta hai wo `1 3 2024` chhapta hai.

**Udaharan 3:** `30 4 2025` → `1 5 2025`

Kyun ye example? April me 30 din hain, isliye 30 uska aakhri din hai. Jo code April ko 31 din wale months ke saath rakhta hai wo `31 4 2025` chhapta hai.

**Udaharan 4:** `28 4 2023` → `29 4 2023`

Kyun ye example? Ye maasoom lagta hai, par ye chhoota hua `break` pakadta hai. Agar 30 din wala group February wale case me gir jaaye, to April ko 28 din milte hain, aur code `1 5 2023` chhapta hai.

**Observations.**

- Months bilkul 3 groups me bant-te hain: 31 din (1, 3, 5, 7, 8, 10, 12), 30 din (4, 6, 9, 11), aur February. Ye 1 `switch` me 3 grouped cases hain.
- February wale case ke andar ek ternary 29 ya 28 chunta hai: `leap ? 29 : 28`.
- Sirf month ke aakhri din par dhyan chahiye. Baaki har din month aur saal wahi rehte hain.

### Brute force

Ek aise calendar se poochho jo rules pehle se jaanta hai. Python ka `datetime.date(y, m, d)` date banata hai, aur `timedelta(days=1)` jodna use agle din par le jaata hai, har rollover humare liye karke:

```text
READ d, m, y
today    ← the calendar date (y, m, d)
tomorrow ← today + 1 day
PRINT the day, month and year of tomorrow
```

Ye perfect checker hai, aur hum isse apna code test karte hain. Par ye poora rule library ke andar chhupa deta hai, aur C me aisa kuch nahi. Interview me tumse ummeed hai ki month lengths aur rollover tum khud likho.

### Optimal

```text
READ d, m, y
leap ← (y % 4 == 0 AND y % 100 ≠ 0) OR y % 400 == 0
SWITCH m:
    CASE 1, 3, 5, 7, 8, 10, 12: max_day ← 31; BREAK
    CASE 4, 6, 9, 11:           max_day ← 30; BREAK
    CASE 2:                     max_day ← leap ? 29 : 28; BREAK
IF d < max_day:
    d ← d + 1
ELSE:
    d ← 1
    IF m == 12: m ← 1; y ← y + 1
    ELSE:       m ← m + 1
PRINT d, m, y
```

C, C++, Java aur JavaScript me grouped cases `case 1: case 3: case 5: ...` ki tarah ek ke baad ek likhe jaate hain, beech me koi code nahi. Program khaali cases se fisal kar shared line tak pahunchta hai. Ye jaan-boojh kar use kiya gaya fall-through hai. Python me, jisme `switch` nahi, har group `m in (...)` wala ek `if` ya `elif` ban jaata hai.

**Ek galat mod: saal ka rollover nahi.** "Aakhri din ke baad agle month ke din 1 par jao" poora lagta hai. Par December ke baad ye month 13 deta hai: `31 12 2025` `1 13 2025` chhapta hai.

**Ek aur galat mod: leap year nahi.** February ko hamesha 28 rakhna 4 me se 3 saal chal jaata hai. Leap year me `28 2 2024` seedha March par kood jaata hai aur 29 February chhod deta hai.

**Teesra galat mod: chhoota hua `break`.** Agar line `max_day = 30;` ke baad `break` na ho, to program `case 2` me gir jaata hai aur `max_day` ko 28 ya 29 kar deta hai. Tab har 30 din wala month 1 ya 2 din pehle khatam ho jaata hai.

> **Note:** Har bhare hue case ko apna `break` chahiye. Case ko khaali sirf tab chhodo jab tum **chahte** ho ki wo agle case ka code share kare, aur un khaali cases ko ek doosre ke bilkul saath rakho.

## Code likho

Submit se pehle ye check karo:

- Kya 31 din wale group me 7 months hain, 7 aur 8 dono ke saath?
- Kya 30 din wale group me 4 months hain, April se shuru?
- Kya har group `break` par khatam hota hai?
- Kya February `leap ? 29 : 28` hai, leap rule me brackets ke saath?
- Kya ye `d < max_day` hai, taaki aakhri din khud roll over ho?
- December ke baad kya tum `m` ko 1 karte ho **aur** `y` me 1 jodte ho?
- Kya tum `d m y` single spaces ke saath aur bina aage ke zero ke chhapte ho?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample, `31 12 2025`, par dry-run karte hain.

[[visual:next-date-dry-run]]

| Step | d | m | y | leap | max_day |
|---|---|---|---|---|---|
| read | 31 | 12 | 2025 | – | – |
| leap | 31 | 12 | 2025 | false | – |
| len | 31 | 12 | 2025 | false | 31 |
| roll | 1 | 1 | 2026 | false | 31 |

Phir `1 1 2026` chhapta hai. `d`, `max_day` se chhota nahi tha, isliye din 1 ho gaya. Month 12 tha, isliye month 1 ho gaya aur saal 1 badh gaya.

**Time complexity (samay) kya hai?** O(1): 1 `switch`, 1 leap test aur 2 comparisons, kisi bhi date ke liye. Brute force bhi O(1) hai.

**Space complexity kya hai?** O(1): 3 numbers, `leap` aur `max_day`.

**Dilchasp observations.**

- Normal saal ke 365 dinon me se sirf 12 kisi month ke aakhri din hain, aur sirf 1 saal badalta hai. Random dinon se bana test set inhe lagbhag kabhi nahi chhoota. Isiliye hamare tests jaan-boojh kar month ke end chunte hain.
- Leap rule 4 saal me sirf 1 date ke liye matter karta hai: 28 February. Baaki har date par jawab leap year aur normal year me ek jaisa hai.
- `switch` "1 se 11" jaisi range test nahi kar sakta, par yahan wo perfect hai kyunki har month 1 exact value hai.

**Aam galtiyan.**

- December ke liye khaas case nahi, jisse month 13 ban jaata hai.
- February hamesha 28, ya leap rule bina 100 ya 400 wale hisse ke.
- April, June, September ya November ko 31 din dena.
- Chhoota hua `break`, jisse ek group agle case me gir jaata hai.
- `d < max_day` ki jagah `d <= max_day`, jisse aakhri din 32 ya 31 tareekh ban jaata hai.

> **Note:** Kisi bhi date wale code ke liye ye test karo: 31 din wale month ka aakhri din, 30 din wale ka, leap aur normal saal me February ka, aur December ka. Ye 5 dates zyaadatar bugs pakad leti hain.

**Related problems.** `movie-ticket-price` bhi exact dinon ke chhote set me se value chunta hai, aur 2 taraf ke choice ke liye ternary use karta hai. `month-days-switch` sirf month-length wala `switch` hai, aur isse pehle achha warm-up hai.

**Interview follow-up.** **Pichhle** din ki date kaise chhapoge? Agar `d` 1 se zyada hai, to 1 ghatao. Warna pichhle month par jao aur `d` ko us month ki length karo. January se pehle pichhle saal ka December aata hai. Dhyan do ki ab tumhe **pichhle** month ki length chahiye, isliye `switch` naye month par chalna chahiye, move karne ke baad.

**Month ki length grouped cases wale switch se lo, din me 1 jodo jab tak wo aakhri na ho, aur sirf 31 December ko saal badalne do.**
