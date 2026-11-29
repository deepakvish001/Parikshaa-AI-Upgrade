## Samasya

**Ek date `d m y`, jisme `d` 1 se 40 tak, `m` 1 se 15 tak aur `y` 1 se 9999 tak hai. Agar date Gregorian calendar me hai to `VALID` chhapo, warna `INVALID`.**

```text
Input:  29 2 2024
Output: VALID
```

Ye is chapter ka sabse bada rule hai. Date tabhi asli hai jab 3 baatein ek saath sach hon: month exist karta ho, din kam se kam 1 ho, aur din us month ki length se zyada na ho. Length month par depend karti hai, aur February ke liye leap-year rule par bhi. Isliye hum `||` aur `&&` se chhote `bool` facts banate hain, aur phir unhe kuch saadhe `if` blocks me use karte hain. Na `else if` chahiye na `switch`.

## Samasya samjho

**Input.** Ek line me 3 poore numbers `d m y`. Starter ne unhe pehle se `int` variables me padh liya hai.

- Kya month galat ho sakta hai? **Haan.** `m` 13, 14 ya 15 ho sakta hai, aur aisi date `INVALID` hai, din kuch bhi ho.
- Kya din 0 ho sakta hai? **Nahi.** `d` kam se kam 1 hai, isliye humein din ka sirf upar wala end check karna hai.
- Kya din bahut bada ho sakta hai? **Haan**, 40 tak. Kisi month me 31 se zyada din nahi hote.
- Kaun se saal leap years hain? Jo 4 se divide hon aur 100 se nahi, ya jo 400 se divide hon. Ye rule hum 1 se 9999 tak har saal ke liye use karte hain.

**Output.** Ek shabd: `VALID` ya `INVALID`, capital letters me.

**Process.** Month check karo. Agar wo theek hai, to usme dinon ki ginti nikaalo, aur `d` ko us number se compare karo.

> **Note:** Bade rule ko naam wale facts me todo: `leap`, `long31`, `short30`. Har fact ek chhoti line hai jise tum alag se check kar sakte ho. Phir aakhri faisla lagbhag statement jaisa padhta hai.

## Hal tak pahuncho

Chalo kuch form dates haath se check karte hain, jaise Neelima karti.

**Udaharan 1:** `29 2 2024` → `VALID`

Kyun ye example? Ye pehla sample hai. 2024 4 se divide hota hai aur 100 se nahi, isliye ye leap year hai, aur February me 29 din hain. Bina leap-year rule wala code yahan `INVALID` kehta hai.

**Udaharan 2:** `31 4 2025` → `INVALID`

Kyun ye example? Ye doosra sample hai. April me 30 din hain, isliye din 31 exist nahi karta. Jo code April ko 31 din deta hai, wo `VALID` kehta hai.

**Udaharan 3:** `29 2 1900` → `INVALID`

Kyun ye example? 1900 4 se divide hota hai, par 100 se bhi divide hota hai aur 400 se nahi. Isliye ye leap year **nahi** hai. Jo code sirf `y % 4 == 0` check karta hai, wo yahan `VALID` kehta hai.

**Udaharan 4:** `29 2 2000` → `VALID`

Kyun ye example? 2000 100 se divide hota hai, par 400 se bhi, isliye ye leap year **hai**. Jo code 400 wala hissa bhool jaata hai, wo yahan `INVALID` kehta hai.

**Observations.**

- 31 din wale months 1, 3, 5, 7, 8, 10 aur 12 hain: 7 equalities ka ek `||`. Dhyan do ki 7 aur 8 dono lambe hain.
- 30 din wale months 4, 6, 9 aur 11 hain: 4 equalities ka ek `||`.
- 1 se 12 me baaki har month February hai, jisme 28 din hain, ya `leap` true ho to 29.
- Leap rule ko apne brackets chahiye: `(y % 4 == 0 && y % 100 != 0) || y % 400 == 0`.

### Brute force

Ek aise calendar se poochho jo rules pehle se jaanta hai. Python me ek built in hai: `datetime.date(y, m, d)` date banata hai, aur jab date exist na kare to error dekar mana kar deta hai:

```text
TRY:
    make the date (y, m, d)
    PRINT "VALID"
IF IT FAILS:
    PRINT "INVALID"
```

Ye perfect checker hai, kyunki library ko laakhon logon ne test kiya hai. Par ye rule ke baare me kuch nahi sikhata, isme `try` chahiye, jo humne nahi seekha, aur C me aisa kuch nahi. Interview me rule tumhe khud likhna hoga.

### Optimal

```text
READ d, m, y
leap    ← (y % 4 == 0 AND y % 100 ≠ 0) OR y % 400 == 0
long31  ← m is 1, 3, 5, 7, 8, 10 or 12
short30 ← m is 4, 6, 9 or 11
IF m < 1 OR m > 12:
    ans ← "INVALID"
ELSE:
    max_day ← 28
    IF long31:            max_day ← 31
    IF short30:           max_day ← 30
    IF m == 2 AND leap:   max_day ← 29
    IF d <= max_day: ans ← "VALID"
    ELSE:            ans ← "INVALID"
PRINT ans
```

`max_day` set karne wale 3 `if` blocks alag hain, chain me nahi. Ye safe hai kyunki kisi bhi month ke liye unme se zyada se zyada ek hi true ho sakta hai.

**Ek galat mod: leap year hi nahi.** February ko hamesha 28 rakhna zyaadatar dates ke liye theek lagta hai. Par tab sample `29 2 2024` `INVALID` chhapta hai.

**Ek aur galat mod: sirf `y % 4 == 0`.** Ye 2024 sahi deta hai aur 2023 bhi, isliye lagta hai kaam ho gaya. Par 1900, 2100 aur 2200 leap years ban jaate hain, aur `29 2 1900` `VALID` chhapta hai.

**Teesra galat mod: `m < 1 && m > 12`.** Rule "month 1 se 12 tak hai" hai `1 <= m && m <= 12`. De Morgan ke law se iska NOT hai `m < 1 || m > 12`. Comparisons ulat dena par `&&` rehne dena aisa test deta hai jise koi month pass nahi kar sakta, isliye month 13 nikal jaata hai.

> **Note:** "Ya" wale har rule ke 2 sides check karne padte hain. Leap rule ke liye ek saadha leap year (2024), ek saadha normal year (2023), ek century jo leap nahi (1900) aur ek century jo leap hai (2000) test karo.

## Code likho

Submit se pehle ye check karo:

- Kya `leap` me 4 aur 100 wale hisse ke charon taraf brackets hain?
- Kya `long31` me 7 months hain, 7 aur 8 dono ke saath?
- Kya `short30` me 4 months hain, April se shuru?
- Kya month test `m < 1 || m > 12` hai, `||` ke saath?
- Kya February ka 29 sirf `m == 2 && leap` par set hota hai?
- Kya tum `VALID` aur `INVALID` capital letters me chhapte ho?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko pehle sample, `29 2 2024`, par dry-run karte hain.

[[visual:date-dry-run]]

| Step | d | m | y | leap | long31 | short30 | max_day | ans |
|---|---|---|---|---|---|---|---|---|
| read | 29 | 2 | 2024 | – | – | – | – | – |
| leap | 29 | 2 | 2024 | true | – | – | – | – |
| month | 29 | 2 | 2024 | true | false | false | – | – |
| feb | 29 | 2 | 2024 | true | false | false | 29 | – |
| day | 29 | 2 | 2024 | true | false | false | 29 | VALID |

Phir `VALID` chhapta hai. Na `long31` true tha na `short30`, isliye `max_day` 28 hi raha jab tak February wale block ne use 29 nahi kiya.

**Time complexity (samay) kya hai?** O(1): comparisons ki ek fixed ginti, date kuch bhi ho. Brute force bhi O(1) hai.

**Space complexity kya hai?** O(1): 3 numbers, 3 `bool` facts aur `max_day`.

**Dilchasp observations.**

- "31 din, phir 30, phir 31" wala andaaza July aur August par toot jaata hai, jo dono 31 ke hain. Isiliye months ki list kisi bhi pattern se zyada safe hai.
- Short-circuit leap rule ki madad karta hai: zyaadatar saalon ke liye `y % 4 == 0` false hai, aur `&&` turant ruk jaata hai.
- Har 4 me se 1 saal leap year hai, sivaay har 400 me 3 century saalon ke. Isliye 400 saalon me bilkul 97 leap years hote hain.

**Aam galtiyan.**

- Leap year bilkul nahi.
- Leap rule bina 100 wale hisse ke, ya bina 400 wale hisse ke.
- Leap rule ke brackets hata dena.
- April, June, September ya November ko 31 din dena.
- Month test me `&&`, jahan De Morgan ka law `||` maangta hai.

> **Note:** Har month ke 2 tez kone hain: uska aakhri din, jo `VALID` hai, aur uske agle din, jo `INVALID` hai. February ke liye leap aur normal dono saalon me ye dono test karna zyaadatar bugs pakad leta hai.

**Related problems.** `shop-open-now` bhi apna jawab ek `&&` ke andar `||` groups se banata hai, aise brackets ke saath jo matlab badal dete hain. `leap-year-rule` sirf leap rule hai, aur use pehle solve karna faayde ka hai.

**Interview follow-up.** Agle din ki date kaise chhapoge? Agar `d` `max_day` se chhota hai, to din me 1 jodo. Warna din ko 1 karo aur month me 1 jodo; aur agar month 12 tha, to use 1 karo aur saal me 1 jodo. Yahan banaya hua wahi `max_day` saara kaam karta hai.

**Date check karne ke liye pehle `||` aur `&&` se chhote naam wale facts banao, phir kuch saadhe `if` blocks se month ki length set karo, aur din ko usse compare karo.**
