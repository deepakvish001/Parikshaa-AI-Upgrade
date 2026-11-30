## Samasya

**Har bus pass ke liye hume do tareekhein milti hain, issue date aur aaj, `DD-MM-YYYY` ki tarah. Pass valid hai jab aaj issue date ke zyada se zyada 30 din baad ho. Asli mahino ki lambai aur leap years gin kar `VALID` ya `EXPIRED` print karna hai.**

```text
Input                       Output
3                           VALID
01-07-2025 31-07-2025       EXPIRED
14-02-2024 16-03-2024       VALID
28-12-2023 05-01-2024
```

Pehla pass theek 30 din baad use hota hai: abhi bhi valid. Doosra 29 February 2024 paar karta hai, isliye gap 31 din hai. Teesra naya saal paar karta hai, aur gap sirf 8 din hai.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle ek system se samasya samjhein, to baad me galtiyan kam hoti hain. Polya ke shabdon me: anjaan kya hai, diya kya hai, aur shart kya hai?

> **Note:** Ye revision ka problem hai, isliye statement auzaar ka naam nahi batata. Auzaar chunna bhi kaam ka hissa hai. Shabd dheere padho aur poochho ki wo kis pattern ki taraf ishaara karte hain.

Chalo statement ko uske **key parts** me todte hain:

- **Anjaan** har pass ka ek shabd hai: `VALID` ya `EXPIRED`.
- **Diya** hai do tareekhein, ek tay shakal ke **text** me: do digits, dash, do digits, dash, chaar digits.
- **Shart** hai "issue date se aaj tak dinon ki ginti **zyada se zyada 30** ho". 30 ke barabar valid hai.
- **Asli calendar**: mahino ki lambai alag hai, aur February saal par nirbhar hai.

Poora program hum khud likhte hain, to pehle uska dhaancha likhte hain:

```cpp
int main() {
    // read t
    // for each pass: read the two dates as words
    //     cut each date into day, month, year
    //     turn each date into a day number
    //     gap = today - issue; print VALID if gap <= 30
    return 0;
}
```

### Input ke baare me sawaal

- Kya dono tareekhein alag saalon me ho sakti hain? **Haan**, aur bahut door bhi.
- Kya aaj issue date se pehle ho sakta hai? **Nahi**.
- Kaunse saal? **2000 se 2099**.
- Kya tareekhein hamesha asli hain? **Haan**. Koi `31-04` ya `29-02-2025` nahi.

### Niyam ke baare me sawaal

- Kya 30 din baad valid hai? **Haan**.
- Kya 31 din baad valid hai? **Nahi**.
- Kya issue ka din khud valid hai? **Haan**, gap 0 hai.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
01-07-2025 31-07-2025   ->  VALID
```

**Kyun ye example?** Ek hi mahina, gap theek 30. Ye jaanchta hai ki hum `<= 30` use karein, `< 30` nahi.

```text
14-02-2024 16-03-2024   ->  EXPIRED
```

**Kyun ye example?** 2024 leap year hai. 14 February se 29 February tak 15 din hain, aur phir 16 din aur: 31. Agar leap year bhool gaye, to 30 milta hai aur hum `VALID` keh dete hain.

```text
10-03-2023 10-03-2024   ->  EXPIRED
```

**Kyun ye example?** Wahi din aur mahina, ek saal baad. Agar sirf din aur mahina dekhein, to gap 0 lagta hai.

Kuch observations:

- Do tareekhon ko ghatana mushkil hai. Do **numbers** ghatana aasan hai. To chalo har tareekh ko ek number banate hain: uska **day number**, 1 January 2000 se gina hua.
- `d-m-y` ka day number hai: `y` se pehle ke poore saalon ke saare din, plus saal `y` me `m` se pehle ke poore mahino ke saare din, plus `d`.
- Ek **days-in-month table** `DAYS[1..12]` aur ek function `is_leap(y)` har mahine ki lambai dete hain. Jab `is_leap(y)` true ho, February ko 29 milte hain.
- Text ki shakal tay hai, isliye `text[0:2]`, `text[3:5]` aur `text[6:10]` din, mahina aur saal kaat lete hain. C++ me `substr(3, 2)` shuru aur **lambai** leta hai; Java me `substring(3, 5)` shuru aur **ant** leta hai.

### Brute force

Issue date se shuru karo aur ek-ek din aage badho, mahina aur saal palatte hue, jab tak aaj na aa jaaye ya 30 se zyada kadam na ho jaayein:

```python
while (y, m, d) != target and steps <= 30:
    d += 1
    if d > month_len(m, y):
        d = 1
        m += 1
        if m > 12:
            m = 1
            y += 1
    steps += 1
```

Ye sahi hai aur zyada se zyada 31 kadam me ruk jaata hai, to dheema bhi nahi hai. Par palatne ke niyam me galti karna aasan hai, aur ye sirf "kya gap 30 se upar hai?" batata hai, "gap kitna hai?" nahi.

### Optimal

Ek baar, 100 saalon par loop se, `year_start[k]` banao = saal `2000 + k` ke 1 January se pehle ke din. Phir `day_number(d, m, y) = year_start[y - 2000] + (saal y me mahine 1 .. m - 1 ke din) + d`. Gap hai `day_number(today) - day_number(issue)`.

Chalo `14-02-2024 16-03-2024` par haath se chalate hain, pehli tareekh se shuru karke:

- Issue: `year_start[24]` 2000 se 2023 tak ginta hai: 24 saal, unme 6 leap, to `24 · 365 + 6 = 8766`. February se pehle ke mahine: January, 31. Plus 14. Day number `8766 + 31 + 14 = 8811`.
- Aaj: wahi `8766`, plus January 31 aur February **29** (2024 leap hai), plus 16. Day number `8766 + 60 + 16 = 8842`.
- Gap: `8842 - 8811 = 31`. 30 se upar, to `EXPIRED`.

Ek galat mod jo dekhne layak hai: ek jaldi wala idea hai `gap = (m2 - m1) · 30 + (d2 - d1)`, "har mahina lagbhag 30 din ka". `31-01-2025 02-03-2025` par ye 31 deta hai, par asli gap 30 hai, kyunki February 2025 me 28 din hain. Aur ye saal ko poori tarah nazarandaaz karta hai. **Seekh: jo niyam "lagbhag sahi" hai, wo theek unhi cases par galat hai jinhe tests jaanchte hain.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `DAYS[0]` ek dummy hai, taaki `m` 1 se 12 tak `DAYS[m]` chale? Haan.
- Kya `is_leap` poora niyam (4, 100, 400) use karta hai? Haan.
- Kya mahino wala loop `m` se **pehle** rukta hai? Haan: `month < m`.
- Kya test `gap <= 30` hai? Haan.
- Kya hum har tareekh ko ek word ki tarah padhte hain, numbers ki tarah nahi? Haan, dash uska hissa hain.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: har pass ke do day numbers aur faisla.

[[visual:bus-pass-validity-dry-run]]

### Time complexity kya hai?

100 saalon ki table ek baar banti hai. Uske baad har tareekh zyada se zyada 11 mahino ka jod leti hai, isliye Time complexity kul `O(t)` hai, chhote constant ke saath.

### Space complexity kya hai?

`O(1)` extra: 13 aur 101 numbers ki do chhoti tables.

### Dilchasp observations

- Mushkil cheez (tareekh) ko aasan cheez (number) me badalne se tulna bilkul aasan ho jaati hai. Yahi trick time `HH:MM` ko minutes me badalti hai.
- Leap ka niyam ek function me rehta hai, isliye wo ek baar likha aur ek baar jaancha jaata hai.
- `year_start` table ek chalta jod hai, arrays chapter ka prefix idea.

### Aam galtiyan

- Leap years bhoolna, ya sirf "4 se bat jaaye" use karna.
- Har mahine ko 30 din ka maanna.
- Jab tareekhein ek saal door hon tab saal ko nazarandaaz karna.
- `< 30` likhna, jo din 30 par use hue pass ko mana kar deta hai.
- C++ ke `substr(start, length)` ko Java ke `substring(start, end)` se mila dena.

### Hamare tests kin edge cases ko jaanchte hain

Theek 30 aur 31 ke gaps, leap years me 29 February paar karne wale passes, naya saal paar karne wale passes, ek hi tareekh do baar, wahi din aur mahina par saalon door tareekhein, aur 2000 se 2099 ke pehle aur aakhri din.

### Interview follow-ups

- "Pass ka aakhri valid din print karo." Issue ke day number me 30 jodo, phir saalon aur mahino par chal kar number ko wapas tareekh banao.
- "1 se 9999 tak koi bhi saal chalao." `year_start` table bahut lambi ho jaati hai; `y` se pehle ke leap years formula `(y - 1) / 4 - (y - 1) / 100 + (y - 1) / 400` se gino.

**Reflection naye idea ko purane se jodta hai: tareekh bas ek mixed-base number hai, aur use ek saada number banana wahi idea hai jo digits ki string ko integer banata hai.**
