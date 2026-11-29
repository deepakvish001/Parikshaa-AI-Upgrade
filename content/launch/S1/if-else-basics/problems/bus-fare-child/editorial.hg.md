## Samasya

**`age` saal ka passenger (1 ≤ age ≤ 100) ek bus me chadhta hai jiska poora kiraya `f` rupaye hai (1 ≤ f ≤ 10^4). Agar `age` 12 se kam hai, to upar round kiya aadha kiraya `(f + 1) / 2` chhapo. Warna `f` chhapo.**

```text
Input:  8 75
Output: 38
```

Yahan do chhoti skills milti hain. Pehli nayi hai: ek `if` jo value sirf kuch passengers ke liye badalta hai. Doosri purani hai: poore numbers se upar round karna, jo aapne ceil wale problems me dekha. Mushkil hissa code nahi hai. Mushkil hai "12 se kam" aur "upar round" ko bilkul sahi padhna.

## Samasya samjho

**Input.** Ek line me 2 poore numbers, `age` aur `f`. Starter ne unhe pehle se `int` variables me padh liya hai.

- Kya yahan 12 saal wala bachcha hai? **Nahi.** "12 se kam" ka matlab 11, 10, 9 waghera. 12 saal wala poora kiraya deta hai.
- Kya `f` odd ho sakta hai? **Haan**, jaise 75. Tab aadha 37.5 hai, aur rule kehta hai use upar 38 tak round karo.
- Kya `f` 1 ho sakta hai? **Haan.** 1 ka aadha upar round karke 1 hai, isliye bachcha bhi 1 rupaya deta hai.
- Kya `int` kaafi hai? **Haan.** `f + 1` zyada se zyada 10001 hai.

**Output.** Ek poora number: kiraya.

**Process.** Har passenger poore kiraye se shuru karta hai. Sirf jab age 12 se kam ho, kiraya aadhe me badalta hai, upar round karke. Phir kiraya chhapta hai.

> **Note:** Ye lesson wala "default value, jise ek saadha `if` badalta hai" shape hai. Zyadatar passengers `f` dete hain, isliye `f` default hai. `if` sirf special case sambhalta hai. `else` ki zaroorat nahi.

## Hal tak pahuncho

Chalo kuch tickets haath se nikaalte hain.

**Udaharan 1:** `8 75` → `38`

Kyun ye example? Ye pehla sample hai. 8 12 se kam hai, isliye bachcha aadha deta hai. 75 ka aadha 37.5 hai, jo upar round hokar 38 banta hai. Poore numbers wala `75 / 2` 37 deta hai, jo 1 rupaya kam hai.

**Udaharan 2:** `35 120` → `120`

Kyun ye example? Ye doosra sample hai. 35 12 se kam nahi hai, isliye condition false hai. `if` block skip hota hai aur kiraya 120 hi rehta hai.

**Udaharan 3:** `12 100` → `100`

Kyun ye example? Ye boundary hai. 12 12 se kam nahi hai. `age <= 12` wala program yahan 50 deta hai, jo galat hai. Har boundary rule ko bilkul boundary value par test chahiye.

**Udaharan 4:** `11 100` → `50`

Kyun ye example? Ek saal chhota, aur jawab badal jaata hai. Even kiraye me aadha exact hai: poore numbers me (100 + 1) / 2 = 101 / 2 = 50. Yaani wahi formula odd aur even dono kirayon par chalta hai.

**Observations.**

- Faisla ek condition par tika hai: `age < 12`.
- Jab ye true hai, kiraya `(f + 1) / 2` hai. Jab false hai, kiraya `f` hai.
- `(f + 1) / 2` `f / 2` ka ceil hai, wahi trick jo `(s + b - 1) / b` me `b` = 2 ke saath hai.

### Brute force

Dono branches poori likho, har ek me print ke saath, aur round kiya aadha zyada seedhe tareeke se banao:

```text
READ age, f
IF age < 12:
    half ← f / 2 + f % 2     (whole-number division)
    PRINT half
ELSE:
    PRINT f
```

Odd kiraye ke liye `f % 2` 1 hai aur even ke liye 0. Isliye ye chhoota hua 1 rupaya sirf tab jodta hai jab aadha kata ho. 75 ke liye: 37 + 1 = 38. Ye sahi hai, par isme 2 prints hain, aur 2 prints matlab 2 jagah jahan typo chhup sakta hai.

### Optimal

```text
READ age, f
fare ← f
IF age < 12:
    fare ← (f + 1) / 2       (whole-number division)
PRINT fare
```

Pehle sample par: fare 75 se shuru hota hai, condition `8 < 12` true hai, aur fare 76 / 2 = 38 ban jaata hai. Doosre par: fare 120 se shuru hota hai, condition `35 < 12` false hai, block skip hota hai, aur 120 chhapta hai.

**Ek galat mod.** `age <= 12`. Ye "12 tak" jaisa padhta hai, aur dono samples pass kar leta hai. Par rule kehta hai "12 se kam". `12 100` ke liye ye 100 ki jagah 50 chhapta hai. Pehle shabd padho, phir operator chuno: "se kam" `<` hai, "12 ya zyada" `>=` hai.

**Ek aur galat mod.** `fare = f / 2`. Even kirayon ke liye theek hai, isliye 120 se jaldi wala test sahi dikhta hai. Par 75 ke liye ye 37 deta hai, aur conductor har odd ticket par 1 rupaya khota hai.

**Ek chupa hua galat mod.** Condition ke turant baad `;`:

```text
if (age < 12);
{
    fare = (f + 1) / 2;
}
```

`;` `if` ko wahin khatam kar deta hai. Neeche wala block ab sirf ek block hai, aur wo har passenger ke liye chalta hai. Isliye `35 120` 60 chhapta hai. Code compile ho jaata hai, isliye ye dikhna mushkil hai.

> **Note:** `if (...)` ke turant baad kabhi `;` mat lagao. `{` condition ke ekdum baad aana chahiye. Kai editors iski warning dikhate hain; apni warnings padho.

## Code likho

Submit se pehle ye check karo:

- Kya condition `age < 12` hai, `age <= 12` nahi?
- Kya main aadha `(f + 1) / 2` (Python `//`) se upar round karta hoon?
- JavaScript me, kya main fraction `Math.floor` se kaat-ta hoon?
- Kya `if (...)` aur `{` ke beech koi `;` nahi hai?
- Kya maine 11, 12 aur ek odd kiraya test kiya?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `8 75` par dry-run karte hain.

[[visual:child-fare-dry-run]]

| Step | age | f | fare |
|---|---|---|---|
| read | 8 | 75 | – |
| start | 8 | 75 | 75 |
| half | 8 | 75 | 38 |

Phir `38` chhapta hai. `35 120` par "half" wala step kabhi nahi hota: fare 120 hi rehta aur waise hi chhapta.

**Time complexity (samay) kya hai?** O(1). Ek comparison, zyada se zyada ek division, ek print. Brute force bhi O(1) hai.

**Space complexity kya hai?** O(1): 3 chhote `int` boxes.

**Dilchasp observations.**

- Bachcha kabhi bade se zyada nahi deta: kam se kam 1 wale har `f` ke liye `(f + 1) / 2` zyada se zyada `f` hai.
- `f` = 1 par dono 1 dete hain. Bas yahi ek kiraya hai jahan bachcha aur bada barabar dete hain.
- Upar round kiya aadha `f - f / 2` bhi hai. 75 ke liye: 75 - 37 = 38. Wahi number, doosre tareeke se likha hua.

**Aam galtiyan.**

- Boundary 12 par `<` ki jagah `<=`.
- `f / 2`, jo neeche round karta hai.
- `if (...)` ke baad `;`, jisse block sabke liye chalta hai.
- Condition me `=`, jaise `if (age = 8)`, jo compare ki jagah assign karta hai.

> **Note:** Boundary wale kisi bhi rule ke liye 3 inputs test karo: ek bilkul andar (11), khud boundary (12), aur ek door bahar (35). `<` aur `<=` ke zyadatar bugs boundary value par dikhte hain.

**Related problems.** `divisible-by-k` 2 shabdon me se chunne ke liye `if`/`else` use karta hai. `water-level-alert` ek faisle se 2 lines chhapta hai, aur dikhata hai ki braces kyun zaroori hain.

**Interview follow-up.** Agar 60 ya zyada age ke seniors bhi aadha dete? Ek `if` me ek hi condition ke saath, aap pehle wale ke baad doosra saadha `if (age >= 60)` jod sakte ho. S1 me aage `||` dono ko ek condition me jodne deta hai.

**Normal value se shuru karo, aur special case ke liye ek `if` ko use badalne do.**
