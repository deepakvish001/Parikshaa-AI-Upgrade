## Samasya

**Hume `n` students milte hain, har ek ka naam aur score. Input ke kram me un naamon ko print karna hai jinka score class average se strictly zyada hai, ya `NONE`.**

```text
Input        Output
5            Riya Meera
Riya 72
Kabir 58
Meera 90
Dev 64
Anu 71
```

Total 355 hai aur average `355 / 5 = 71`. Riya (72) aur Meera (90) usse upar hain. Anu (71) theek uske barabar hai, isliye wo print nahi hoti.

## Samasya samjho

Seedhe code par mat koodo. Agar pehle ek system se samasya samjhein, to baad me galtiyan kam hoti hain.

> **Note:** Revision set me pattern shabdon me chhupa hota hai. "Class average" pehle ek total kehta hai; "har wo student jo" ek doosra walk aur ek `if` kehta hai. Ek hi array par do pass.

Chalo statement ko uske **key parts** me todte hain:

- Hume `n` **records** milte hain: ek naam aur ek score. Hum unhe do arrays me rakhte hain, ya ek chhote struct me.
- **Average** `total / n` hai, aur ye ek **fraction** ho sakta hai.
- "Upar" **strict** hai: average ke barabar upar nahi hai. Ye zaroori hai.
- Naam **input ke kram** me nikalte hain, ek line me.
- Agar koi upar nahi hai, to **`NONE`** print karo.

Poora program hum khud likhte hain, to pehle uska dhaancha likhte hain:

```cpp
vector<string> aboveAverage(const vector<string>& names, const vector<long long>& marks, int n) {
    // pass 1: total of all marks
    // pass 2: keep each name whose mark is above total / n
    // return the kept names
}
```

### Scores ke baare me sawaal

- Kya score negative ho sakta hai? **Haan**. Galat jawab points kaat lete hain.
- Range? **-10^6 se 10^6.**
- Total kitna bada ho sakta hai? `2·10^4 · 10^6 = 2·10^10`. Ye **`int` ki seema se zyada** hai, isliye total `long long` hai.

### Naamon ke baare me sawaal

- Wo kya hain? **1 se 10 English letters.** Hum unhe waise hi print karte hain.

### Output ke baare me sawaal

- Single spaces ke saath naamon ki ek line, ya shabd `NONE`.
- `NONE` kab hai? **Sirf jab har score barabar ho**: warna top score average se upar hota hai.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
Riya 72, Kabir 58, Meera 90, Dev 64, Anu 71   ->  Riya Meera
```

**Kyun ye example?** Average poora number hai, 71, aur Anu theek us par hai. Sirf strict comparison hi use bahar rakhta hai.

```text
Sam -2, Tara -1, Uma -1                       ->  Tara Uma
```

**Kyun ye example?** Total -4 hai, to average `-4 / 3 = -1.33...` hai, ek negative fraction. -1 wale Tara aur Uma usse upar hain.

```text
Om 50, Gita 50                                ->  NONE
```

**Kyun ye example?** Har score ek jaisa hai, isliye koi average se upar nahi hai.

Kuch observations:

- **Total** jaane bina hum kisi student ke baare me tay nahi kar sakte, isliye do walk chahiye.
- Average fraction ho sakta hai, aur fraction ke saath rounding aati hai. Hum usse bachna chahte hain.
- `marks > total / n` wahi hai jo **`marks · n > total`**, kyunki `n` positive hai. Isme sirf poore numbers hain.

### Brute force

Average ko decimal number ki tarah nikalo aur har score ko usse compare karo:

```python
avg = sum(marks) / n
above = [names[i] for i in range(n) if marks[i] > avg]
```

In limits ke saath `double` kaafi sahi hai, isliye ye paas ho jaata hai. Par decimal average ki aadat aasani se toot-ti hai: computer me `0.1 + 0.2` theek `0.3` nahi hota, aur bade numbers par aakhri digits kho jaate hain. Poore numbers ka sahi hisaab zyada surakshit hai.

### Optimal

Pehla pass: har score ko 64-bit `total` me jodo. Doosra pass: student average se upar theek tab hai jab `marks[i] · n > total` ho. Un naamon ko ek list me rakho, aur list ya `NONE` print karo.

```python
total = 0
for i in range(n):
    total += marks[i]
above = []
for i in range(n):
    if marks[i] * n > total:
        above.append(names[i])
```

Chalo pehle sample par haath se chalate hain, index 0 se shuru karke:

- Pass 1: `total = 72 + 58 + 90 + 64 + 71 = 355`.
- `i = 0`: `72 · 5 = 360 > 355`. Riya rakhi jaati hai.
- `i = 1`: `58 · 5 = 290`. Upar nahi.
- `i = 2`: `90 · 5 = 450 > 355`. Meera rakhi jaati hai.
- `i = 3`: `64 · 5 = 320`. Upar nahi.
- `i = 4`: `71 · 5 = 355`, aur `355 > 355` false hai. Anu nahi rakhi jaati.

Hum `Riya Meera` print karte hain, expected output.

Ek galat mod jo dekhne layak hai: hum `long long avg = total / n` likhte hain aur `marks[i] > avg` compare karte hain. Pehle sample par ye chal jaata hai. Doosre sample par C++ `-4 / 3 = -1` nikalta hai, kyunki integer division **zero ki taraf round** karta hai, aur phir `-1 > -1` false hai: ye `Tara Uma` ki jagah `NONE` print karta hai. Doosri fisalan `>=` hai, jo pehle sample me Anu ko print kar deta hai. Teesri hai `int` total: `10^6` ke paas ke `2·10^4` scores ke saath ye overflow hota hai aur jawab bekaar ho jaate hain. **Seekh: jab comparison me division ho, to cross-multiply karo, aur total ko 64 bits do.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `total` `long long` (Java me `long`) hai? Haan.
- Kya `marks[i] * n` 64 bits me nikalta hai? Haan: `marks[i]` `long long` hai, to product bhi.
- Kya comparison strict hai, `>`? Haan.
- Kya list khaali hone par hum `NONE` print karte hain? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko kadam-kadam dekhte hain: pehla pass total banata hai, aur doosra pass har student ko usse jaanchta hai.

[[visual:above-average-dry-run]]

### Time complexity kya hai?

`n` students par do walk, isliye Time complexity `O(n)` hai.

### Space complexity kya hai?

Naamon aur scores ke liye `O(n)`, aur print hone wale naamon ki list ke liye zyada se zyada `O(n)`.

### Dilchasp observations

- Cross-multiply karna fraction wali samasya ko poore numbers ki samasya bana deta hai. Ye isliye chalta hai kyunki `n > 0` hai, to `>` ki disha nahi badalti.
- C++ aur Java me integer division zero ki taraf round karta hai, jabki Python ka `//` neeche ki taraf. Negative numbers par dono alag jawab dete hain.
- Jab tak sab barabar na hon, top scorer hamesha average se upar hota hai, isliye `NONE` ki theek ek wajah hai.

### Aam galtiyan

- `>` ki jagah `>=`.
- Integer average: C++ aur Java me negative total par galat.
- `int` total ya `int` product `marks[i] * n`.
- Naamon ko input se alag kram me print karna.

### Hamare tests kin edge cases ko jaanchte hain

Ek student (hamesha `NONE`), har score barabar, average par theek baithe scores, fraction average wale negative total, saare scores `-10^6` ya `10^6` par, `int` se kaafi bade total wale `2·10^4` students, aur 1 aur 10 letters ke naam.

### Interview follow-ups

- "Average se neeche wale students bhi print karo." Wahi pass `<` ke saath.
- "Naam nahi, sirf ye print karo ki kitne upar hain." List ki jagah ek counter.

**Reflection naye idea ko purane se jodta hai: ye 64-bit sum ke baad `if` ke saath ginti hai, do passes me do traversal patterns, aur division ko doosri taraf le jaaya gaya.**
