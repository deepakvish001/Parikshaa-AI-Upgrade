## Samasya

**Har saal `y` ke liye, agar wo leap year hai to YES print karo, aur nahi hai to NO. Saal leap hai agar wo 4 se divisible ho, siwaay centuries ke, siwaay 400 ke multiples ke. Is niyam ko ek function `isLeap(y)` ki tarah likho jo true ya false return kare.**

```text
Input          Output
3              YES
2024           NO
1900           YES
2000
```

2024, 4 se divisible hai aur century nahi hai, isliye YES. 1900 century hai aur 400 ka multiple nahi, isliye NO. 2000, 400 ka multiple hai, isliye aakhir me YES.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Jab kisi niyam me "siwaay" aata hai, to har exception ka ek example maango. Wahi examples tumhare pehle tests bante hain.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `t` **saal** milte hain, har line me ek.
- Har saal ke liye hum **YES ya NO** print karte hain, capital letters me.
- Niyam ki **teen parte** hain: **4** se divisible matlab leap, **100** se divisible wo cheen leta hai, **400** se divisible use wapas de deta hai.
- Samasya ek aisa function maangti hai jo **true/false value return kare** (ek boolean). Function faisla karta hai; `main` print karta hai. Isse niyam ek hi jagah rehta hai.

Koi logic likhne se pehle, chalo code ka dhaancha likh lete hain:

```cpp
bool isLeap(int y) {
    // return true if y is a leap year, else false
}
```

Andar ka code abhi nahi pata. Par ye pata hai ki andar kya jaata hai (ek saal), bahar kya aata hai (true ya false), aur jawab ka use kaun karta hai (`main`, YES ya NO print karne ke liye).

### Saalon ke baare me sawaal

- Kya saal chhota ho sakta hai, jaise 1 ya 4? **Haan**. Saal 4 leap year hai, saal 1 nahi.
- Kitna bada ho sakta hai? **10^9 tak.** Ye 32-bit `int` me aa jaata hai.
- Kya zero ya negative ho sakta hai? **Nahi**.
- Kya 100 ka har multiple non-leap year hai? **Nahi**. 400 ke multiples leap years hain.

> **Note:** "Divisible" ka matlab hai remainder zero. Code me "`y`, 4 se divisible hai" ka matlab `y % 4 == 0`. Tumne `%` stage S1 me seekha tha, aur yahan wahi poora auzaar hai.

### Output ke baare me sawaal

- Har saal ke liye ek line, input ke kram me.
- Theek `YES` ya `NO`, kabhi `Yes` ya `true` nahi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
2024   ->  YES
```

**Kyun ye example?** Ye sabse aasan leap year hai: 4 se divisible, century nahi. Zyadatar leap years aise hi dikhte hain.

```text
1900   ->  NO
```

**Kyun ye example?** Ye 4 se divisible hai, to jo hal sirf `% 4` jaanchta hai wo YES kahega. Century wala niyam ise NO bana deta hai.

```text
2000   ->  YES
```

**Kyun ye example?** Ye century hai, to jo hal sirf century wala niyam jaanta hai wo NO kahega. 400 wala niyam ise YES bana deta hai.

Haath se chalane ke liye hum `1900` lenge, kyunki isi saal par pehle do niyam alag-alag jawab dete hain.

Kuch observations:

- 400 ka har multiple 100 ka bhi multiple hai, aur 100 ka har multiple 4 ka bhi multiple hai. To teeno group ek doosre ke **andar baithe** hain, dabbon ki tarah.
- Iska matlab **sabse khaas** niyam (400) kam khaas niyamon par jeetna chahiye.
- Har jaanch ek `%` aur ek tulna hai, to ek saal `O(1)` hai.

### Brute force

Sabse seedha idea ek if-else ladder hai jo sawaal ek-ek karke poochhti hai. Trick kram me hai: **sabse khaas** sawaal pehle poochho.

```python
if y % 400 == 0:
    print("YES")
elif y % 100 == 0:
    print("NO")
elif y % 4 == 0:
    print("YES")
else:
    print("NO")
```

Ye sahi hai. Par ye sahi sirf **kram ki wajah se** hai. Pehli do lines ki jagah badal do aur 2000 NO print karega. Niyam kram me chhupa hai, aur wo kram baad me aasaani se toot sakta hai.

### Optimal

Chalo iski jagah niyam ko ek vaakya me bolte hain: **saal leap hai agar wo 4 se divisible ho aur 100 se nahi, ya agar wo 400 se divisible ho.** Pehle har baat ko ek naam dete hain, phir naamon ko jodte hain:

```python
def is_leap(y):
    by4 = y % 4 == 0
    by100 = y % 100 == 0
    by400 = y % 400 == 0
    return (by4 and not by100) or by400
```

Chalo `1900` par haath se chalate hain, line-dar-line:

- `1900 % 4 = 0`, to `by4 = True`.
- `1900 % 100 = 0`, to `by100 = True`.
- `1900 % 400 = 300`, to `by400 = False`.
- `(True and not True) or False` matlab `(True and False) or False`, jo `False` hai.

`is_leap(1900)` `False` lautata hai, aur `main` `NO` print karta hai. Ab `2000`: `by4`, `by100` aur `by400` teeno `True` hain, to `or by400` wala hissa jawab ko `True` bana deta hai, aur `main` `YES` print karta hai.

> **Note:** Boolean return karne wala function ek sawaal jaisa padha jaata hai: `if is_leap(y)`. Aise functions ko aisa naam do jo `is` ya `has` se shuru ho, taaki `if` English jaisa padha jaaye.

Ek galat raasta jo dekhna chahiye: sabko pehla niyam "har 4 saal" yaad rehta hai, to pehli koshish `return y % 4 == 0` hoti hai. Ye 2024 aur 2000 pass karta hai, aur 2023 bhi. Ye sirf 1900 aur 2100 jaisi centuries par fail hota hai, jo kam aati hain, to kuch random tests ise pakad bhi na paayein. **Seekh: jab niyam me exceptions hon, to har exception ko jaan-boojh kar test karo. Kam aane wala case bhi case hai.**

Doosra galat raasta hai 400 wale niyam ko ulta samajhna aur sochna ki 400 ke multiples "leap nahi" wale hain. Tab 1900 YES kehta hai aur 2000 NO, sach ka bilkul ulta. **Seekh: code karne se pehle niyam ki har parat ko ek asli example par jaancho.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `isLeap` **har raaste** par value lautata hai? Haan, aakhir me ek `return`.
- Kya "divisible" ko `% d == 0` likha hai, `/ d` nahi? Haan.
- Kya `by100` ke saath `not` hai, aur `by400` `or` se juda hai? Haan.
- Kya `main` `YES` aur `NO` capitals me print karta hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam chalte dekhte hain: `isLeap` ke andar ki teen jaanch, phir print hua jawab.

[[visual:leap-dry-run]]

### Time complexity kya hai?

Har saal me teen `%` operations aur kuch tulna hoti hain, to har saal `O(1)` hai aur kul time complexity `O(t)` hai.

### Space complexity kya hai?

`O(1)` extra: abhi wale saal ke teen boolean values.

### Dilchasp observations

- Teen baaton ko naam dene se (`by4`, `by100`, `by400`) ek mushkil ladder ek line ban gayi jise zor se padh sakte ho.
- Kyunki group ek doosre ke andar hain, ladder ko khaas case pehle chahiye. Boolean wale version ko kram se fark nahi padta.
- Boolean function dobara use ho sakta hai: calendar program, "February me kitne din" wala function, ya "saal me kitne din" wala function, sab `isLeap` ko bula sakte hain.

### Aam galtiyan

- Sirf `y % 4 == 0` jaanchna, to 1900 leap ban jaata hai.
- 400 wala niyam bhool jaana, to 2000 leap nahi rehta.
- If-else ladder me 400 se pehle 100 ke baare me poochhna.
- `y % 4 == 0` ki jagah `y / 4 == 0` likhna.
- `YES` ki jagah `Yes` ya `True` print karna.

### Edge cases jo hamare tests jaanchte hain

Shuru ke saal (1, 2, 3, 4), pehli chaar centuries, lagaataar centuries (1700 se 2000), do leap years ke beech ek century (2096, 2100, 2104), sirf 400 ke multiples, `10^9` ke paas ke sabse bade saal, aur `5·10^4` saalon wale lambe inputs.

### Interview follow-ups

- "Saal `y` me February me kitne din hain?" Agar `isLeap(y)` to `29`, warna `28` lautao.
- "1 se `y` tak kitne leap years hain?" Division se gino: `y / 4 - y / 100 + y / 400`.

**Reflection naye idea ko purane se jodta hai: stage S1 ki `%` wali jaanch ab ek function ke andar hai jo haan ya na wale sawaal ka jawab deta hai, aur baaki program bas usse poochhta hai.**
