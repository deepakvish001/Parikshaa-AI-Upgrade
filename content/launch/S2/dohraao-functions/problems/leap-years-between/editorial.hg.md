## Samasya

**Har order ke liye gino ki `y1` se `y2` tak (dono shaamil) kitne saal leap years hain. Ek saal ke liye `isLeap(y)` likho, aur `countLeapYears(y1, y2)` likho jo range ke har saal ke liye use bulaye.**

```text
Input          Output
3              2
2020 2024      0
1899 1901      1
2000 2000
```

2020 se 2024 tak leap years 2020 aur 2024 hain, isliye jawab `2` hai. 1899 se 1901 tak ek bhi nahi: 1900 100 se divisible hai par 400 se nahi. Range 2000 se 2000 sirf ek saal hai, aur 2000 leap year hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Jawab se loop ki seemaayein aur data type tay hote hain, aur dikhta hai ki tum poore input ke baare me sochte ho.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **orders** milte hain. Har order ek range `y1 y2` hai.
- Har order ke liye hum **ek number print karte hain: range me leap years ki ginti**.
- **Dono sire shaamil hain.** Agar `y2` leap year hai, to use ginna zaroori hai. Yahi detail sabse aasaani se chhoot jaati hai.
- Rule ke **teen level** hain: 400, phir 100, phir 4. Checks ka kram zaroori hai.
- Do functions: `isLeap` ek saal ke liye haan ya nahi batata hai, aur `countLeapYears` use kai baar use karta hai. Yahi is chapter ka revision idea hai: ek chhota tool, doosre ke andar bulaya gaya.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
bool isLeap(long long y) {
    // true if y is a leap year
}

long long countLeapYears(long long y1, long long y2) {
    // count the years from y1 to y2 where isLeap is true
}
```

Hume pata hai ki andar kya jaata hai (do saal), bahar kya aata hai (ek ginti), aur kaun kise bulata hai.

### Input ke baare me sawaal

- Kya `y1` aur `y2` barabar ho sakte hain? **Haan.** Tab range ek hi saal ki hai.
- Kya `y1`, `y2` se bada ho sakta hai? **Nahi.**
- Saal kitna bada ho sakta hai? **10^9 tak.** Ye 32-bit `int` me aa jaata hai, par hum `long long` (C++) aur `long` (Java) lete hain taaki aadat surakshit rahe.
- Range kitni lambi ho sakti hai? **`y1` se zyada se zyada 10^5 saal aage.** To har saal par loop kaafi tez hai.

> **Note:** "Range kitni lambi ho sakti hai?" ye sawaal tareeka tay karta hai. 10^5 saal ki range aur zyada se zyada 10 orders ke saath loop lagbhag 10^6 checks karta hai. Ye chhota hai.

### Output ke baare me sawaal

- Har order ke liye ek line, input ke kram me.
- Jawab `0` bhi ho sakta hai, jaise 2101 se 2103 tak.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
2020 2024  ->  2
```

**Kyun ye example?** Ye aasan case hai. Leap years dono siron par hain, to jo loop aakhri saal bhool jaata hai wo `1` print karega.

```text
1899 1901  ->  0
```

**Kyun ye example?** 1900 4 se divisible hai, par wo century hai aur 400 se divisible nahi. Jo code sirf `% 4` check karta hai wo yahan `1` print karta hai.

```text
2000 2000  ->  1
```

**Kyun ye example?** Ye ek saal ki range hai, aur 2000 aisi century hai jo phir bhi leap year hai. Ye 400 wala rule aur "dono sire shaamil" wala rule ek saath jaanchta hai.

Kuch observations:

- Range ka har saal ek baar dekhna padta hai, to kaam range ki lambai ke saath badhta hai.
- Har check me zyada se zyada teen `%` operations hain, to ek saal `O(1)` ka hai.
- Jawab doosre orders par nirbhar nahi karta. Har order ki ginti nayi hai.

### Brute force

Sabse seedha idea hai library se poochhna. Python me `calendar.isleap(y)` hai, aur hum usse gin sakte hain:

```python
import calendar

def count_leap_years(y1, y2):
    return sum(1 for y in range(y1, y2 + 1) if calendar.isleap(y))
```

Ye sahi hai, par jo rule hume aana chahiye use chhupa deta hai. Interview me rule khud likhne ko kaha jaata hai, aur C++ ya Java me aisa koi taiyaar function nahi hai.

### Optimal

Chalo rule ko function ki tarah likhte hain, sabse mazboot rule se sabse kamzor tak check karke:

```python
def is_leap(y):
    if y % 400 == 0:
        return True
    if y % 100 == 0:
        return False
    return y % 4 == 0
```

Ye kram kyun? Agar pehle `% 4` check karein, to 1900 "haan" bol dega aur century wala rule kabhi aayega hi nahi. **Sabse khaas case pehle aata hai.**

Ab counter. Ye har saal ke liye `is_leap` bulata hai aur jawab true ho to ek jodta hai:

```python
def count_leap_years(y1, y2):
    count = 0
    for y in range(y1, y2 + 1):
        if is_leap(y):
            count += 1
    return count
```

Chalo order `1899 1901` par haath se chalate hain, pehle saal se shuru karke:

- `y = 1899`: `1899 % 400` 0 nahi hai, `1899 % 100` 0 nahi hai, `1899 % 4 = 3`. Leap nahi. `count = 0`.
- `y = 1900`: `1900 % 400 = 300`, 0 nahi. `1900 % 100 = 0`, to false lautao. `count = 0`.
- `y = 1901`: `1901 % 4 = 1`. Leap nahi. `count = 0`.
- Loop `y2 = 1901` ke baad khatam hota hai, kyunki `range` `y2 + 1` se pehle ruk jaata hai. Hum `0` print karte hain.

> **Note:** Python me `range(a, b)` `b` se **pehle** ruk jaata hai. `y2` ko shaamil karne ke liye hum `range(y1, y2 + 1)` likhte hain. C++ aur Java me yahi idea `y <= y2` hai, `y < y2` nahi.

Ek galat raasta jo dekhna chahiye: jaldi ki pehli koshish hoti hai `return y % 4 == 0`. Ye 2020, 2024 aur 2000 pass kar leta hai, aur kai log wahin testing rok dete hain. Phir 1900 aata hai aur jawab galat ho jaata hai. **Seekh: jab rule me exceptions hon, to har exception ke liye ek value test karo.**

Ek follow-up idea: `1..y` me leap years ki ginti `y / 4 - y / 100 + y / 400` hai (integer division). Range ka jawab hai `y2` ki ye value minus `y1 - 1` ki ye value. Ye kisi bhi range ke liye `O(1)` me chalta hai, par `y1 - 1` me galti aasaan hai: `y1` ki value ghatao to pehla saal kho jaata hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `isLeap` 400 ko 100 se pehle, aur 100 ko 4 se pehle check karta hai? Haan.
- Kya loop `y2` ko shaamil karta hai? Haan: `y <= y2`, ya `range(y1, y2 + 1)`.
- Kya `count` function ke andar 0 se shuru hota hai, taaki har order naya shuru ho? Haan.
- Kya har order ke liye ek line print hoti hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain: har mila hua leap year, aur har print hua jawab.

[[visual:leap-years-between-dry-run]]

### Time complexity kya hai?

Har saal `O(1)` ka hai, to ek order `O(y2 - y1 + 1)` ka hai. Saare orders milakar Time complexity `O(t · L)` hai, jahan `L` sabse lambi range hai; yahan ye lagbhag 10^6 checks tak hai.

### Space complexity kya hai?

`O(1)` extra. Hum sirf `count` aur loop ka saal rakhte hain.

### Dilchasp observations

- `isLeap` wahi tool hai jo pichhle chapter me tha. Humne use badla nahi; bas loop me bulaya. Isiliye chhote functions ek baar achhe se likhna faayde ka hai.
- `if` checks ka kram bhi logic ka hissa hai. Sabse khaas case pehle.
- Formula `y / 4 - y / 100 + y / 400` bina loop ke wahi cheez ginta hai, jo bahut badi range me kaam aata hai.

### Aam galtiyan

- Sirf `y % 4 == 0` check karna, jisse 1900 aur 2100 leap years gin jaate hain.
- `y < y2` likhna, jisse aakhri saal kabhi check nahi hota.
- Formula me `y1 - 1` ki jagah `y1` lena, jisse `y1` par aaya leap year kho jaata hai.
- Agle order ke liye `count` ko reset karna bhool jaana.

### Edge cases jo hamare tests jaanchte hain

Ek saal ki ranges, bina leap year wali ranges, 1900 aur 2100 jaisi centuries, leap centuries 2000 aur 400, saal 10^9, range ke har sire par leap year, aur theek 10^5 saal lambi ranges.

### Interview follow-ups

- "Ab range 10^9 saal tak lambi ho sakti hai. Kya badlega?" Formula use karo, kyunki loop bahut dheema hoga.
- "`y1` se `y2` tak kitne din hain?" Har saal ke `365` aur har leap year ka ek extra, to yahi ginti kaam aati hai.

**Reflection naye idea ko purane se jodta hai: range par ginti bas ek haan-ya-nahi function hai jo har value ke liye ek baar bulaya jaata hai.**
