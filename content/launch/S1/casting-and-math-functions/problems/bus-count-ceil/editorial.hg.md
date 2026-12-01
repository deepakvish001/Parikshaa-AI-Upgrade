## Samasya

**`s` students hain (1 ≤ s ≤ 10^6) aur har bus me `b` seats hain (1 ≤ b ≤ 100). Sabse kam kitni buses har student ko le ja sakti hain, wo chhapo: `s / b` upar round karke.**

```text
Input:  250 45
Output: 6
```

Saadha division batata hai ki kitni buses **poori bharti** hain. Sawaal kuch aur poochhta hai: kitni buses chahiye taaki school gate par **koi bhi** na chhoote. Ye upar round karna hai, jise **ceil** kehte hain. Hum ise sirf poore numbers se, lesson wale formula se karenge.

## Samasya samjho

**Input.** Ek line me 2 poore numbers, `s` aur `b`. Starter ne unhe pehle se `int` variables me padh liya hai.

- `s + b − 1` kitna bada ho sakta hai? Zyada se zyada 1000000 + 100 − 1 = 1000099. Ye `int` me aaram se fit hota hai, jiski limit lagbhag 2.1 × 10^9 hai.
- Kya `b` 1 ho sakta hai? **Haan.** Tab har student ko ek bus chahiye, aur jawab `s` hai.
- Kya `s` `b` se chhota ho sakta hai? **Haan**, jaise 1 student aur 100 seats. Tab bhi ek bus chahiye.
- Kya `s` 0 ho sakta hai? **Nahi.** `s` kam se kam 1 hai, isliye jawab kam se kam 1 hai.

**Output.** Ek poora number: buses ki ginti.

**Process.** Har bus me `b` students bithao. Agar kuch students bach jaate hain, chahe 1 hi, to ek aur bus jaani chahiye. Agar koi nahi bachta, to bhari hui buses kaafi hain.

> **Note:** Positive poore numbers ke liye C, C++ aur Java me `s / b` **floor** hai: ye sirf bhari hui buses ginta hai. Humein **ceil** chahiye. Dono tabhi barabar hain jab `s` `b` ka exact multiple ho.

## Hal tak pahuncho

Chalo kuch buses haath se ginte hain.

**Udaharan 1:** `250 45` → `6`

Kyun ye example? Ye pehla sample hai. 5 buses 5 × 45 = 225 students le jaati hain, aur 25 bachte hain. Un 25 ko 6th bus chahiye. Saadha `250 / 45` 5 deta hai, jo 25 students ko peeche chhod deta hai.

**Udaharan 2:** `180 60` → `3`

Kyun ye example? Ye doosra sample hai, aur exact multiple hai. 3 buses bilkul 180 le jaati hain, koi seat khaali nahi. Jaldi wala idea "bhari buses + 1" yahan 4 deta hai, jo ek khaali bus bhejta hai.

**Udaharan 3:** `1 100` → `1`

Kyun ye example? Seats se kam students. Poore numbers me `1 / 100` 0 hai, par 1 student ko bhi 1 bus chahiye.

**Udaharan 4:** `101 100` → `2`

Kyun ye example? Ek bhari bus se bas 1 student zyada. Jawab 1 se 2 par koodta hai. Har ceil formula ko bilkul 1 ke leftover ko sambhalna chahiye.

**Observations.**

- Agar leftover hai, to jawab `s / b + 1` hai. Agar nahi, to `s / b` hai. Humne abhi `if` nahi seekha, isliye humein ek formula chahiye jo dono ko sambhale.
- Divide se pehle `s` me `b − 1` jodna bilkul yahi karta hai. 1 se `b − 1` tak ka koi bhi leftover `b` ke agle multiple ke paar dhakel diya jaata hai. 0 leftover sirf `b − 1` upar jaata hai, jo agle multiple tak pahunchne ke liye kaafi nahi.
- Isliye kisi bhi positive `s` aur `b` ke liye `(s + b − 1) / b` hi ceil hai.

### Brute force

Buses ek-ek karke bharo, jaise gate par teachers karte:

```text
left ← s, buses ← 0
WHILE left > 0:
    left ← left − b
    buses ← buses + 1
PRINT buses
```

Isme loop chahiye, jo S1 me aage aata hai. `b = 1` aur `s = 10^6` ke saath ye 1000000 baar chalta hai, jo ek division ke saamne dheema hai. Par ye saaf sahi hai, isliye accha checker hai.

### Optimal

```text
READ s, b
lifted ← s + b − 1
buses  ← lifted / b        (whole-number division)
PRINT buses
```

Pehle sample par try karo: 250 + 44 = 294, aur 294 / 45 = 6. Doosre par: 180 + 59 = 239, aur 239 / 60 = 3. 239 240 se neeche rehta hai, jo 60 ka 4th multiple hai, isliye koi extra bus nahi.

**Ek galat mod.** `s / b + 1`. Ye `250 45` ke liye sahi hai: 5 + 1 = 6. Isi liye ye sahi lagta hai. Par `180 60` ke liye ye 4 deta hai, aur `100 100` ke liye 2. Jab bhi buses bilkul bhar jaati hain, ek khaali bus saath chali jaati hai.

**Ek aur galat mod.** Sirf `s / b`. Ye bhari buses ginta hai aur leftover bhool jaata hai. `250 45` ke liye ye 5 kehta hai, aur 25 bachche school par reh jaate hain.

**Ek chupa hua galat mod.** C++ me `ceil(s / b)` ya Java me `(int) Math.ceil(s / b)`. Ye maths wale shabd "ceil" jaisa dikhta hai, to sahi hi hoga. Par `s / b` `int / int` hai, isliye `ceil` ke dekhne se pehle hi 5 par kat chuka hai. `ceil(5)` 5 hai. `ceil` ko chalane ke liye double division chahiye, `ceil((double) s / b)`. Integer formula zyada simple hai aur hamesha exact hai.

> **Note:** Formula poore numbers me rakho. `(s + b − 1) / b` ko na `cmath` chahiye, na cast, na double, isliye kisi chhoti decimal galti ki chinta nahi.

## Code likho

Submit se pehle ye check karo:

- Kya main divide se **pehle** `b − 1` jodta hoon?
- Kya main poore numbers se divide karta hoon (Python me `//`, JavaScript me `Math.floor`)?
- Kya `s + b − 1` `int` me safe hai? Ye zyada se zyada 1000099 hai, to haan.
- Kya maine `180 60` jaisa exact multiple test kiya (3, 4 nahi)?
- Kya maine seats se kam students test kiye, jaise `1 100` (1, 0 nahi)?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `250 45` par dry-run karte hain.

[[visual:bus-ceil-dry-run]]

| Step | s | b | lifted | buses |
|---|---|---|---|---|
| read | 250 | 45 | – | – |
| lift | 250 | 45 | 294 | – |
| divide | 250 | 45 | 294 | 6 |

Phir `6` chhapta hai. Lambe tareeke se check karo: 6 buses me 270 seats hain, jo 250 ke liye kaafi hain, aur 5 buses me sirf 225, jo kaafi nahi.

**Time complexity (samay) kya hai?** O(1). Ek addition, ek subtraction, ek division aur ek print. Brute force O(s / b) hai, `b` 1 hone par 1000000 steps tak.

**Space complexity kya hai?** O(1): 4 chhote `int` boxes.

**Dilchasp observations.**

- Yahi formula printout ke pages, delivery ke boxes aur quiz ke rounds ginta hai. Jab bhi "group ke ek hisse ko bhi poora group chahiye", ceil socho.
- Leftover khud `s % b` hai. `250 45` ke liye ye 25 hai: aakhri bus me students ki ginti.
- Aakhri bus me khaali seats: `buses × b − s`. `250 45` ke liye ye 270 − 250 = 20 hai.

**Aam galtiyan.**

- `s / b + 1`, jo exact multiples par ek extra bus bhejta hai.
- `s / b`, jo students ko peeche chhod deta hai.
- `int` values ke saath `ceil(s / b)`, jo `ceil` chalne se pehle kat jaata hai.
- `(s + b) / b`, jo 1 zyada jodta hai: `180 60` ke liye 4 deta hai.

> **Note:** Ceil formula ko hamesha 2 inputs par test karo: ek exact multiple aur ek jisme leftover 1 ho. Zyadatar galat formulas in dono me se ek par fail hote hain.

**Related problems.** `average-marks-two-decimals` ulta case hai: wahan humein double chahiye, aur casting hi chaabi hai. `packets-needed-ceil` aamon ko dibbon me pack karne ke liye yahi `(a + b − 1) / b` idea use karta hai.

**Interview follow-up.** Agar `s` 10^18 tak ho sakta? Tab `s + b − 1` `int` me fit nahi hota, isliye aap `long long` / `long` use karoge. `long long` ke bilkul upar ke paas `b − 1` jodna overflow bhi kar sakta hai. Us case ke liye safe roop hai `(s − 1) / b + 1`, jo divide se pehle kabhi nahi jodta. Kam se kam 1 wale kisi bhi `s` ke liye ye wahi ceil hai.

**Poore numbers wale ceil ke liye pehle `b − 1` jodo, phir divide karo: `(s + b − 1) / b`.**
